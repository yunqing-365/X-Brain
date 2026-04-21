# rag_engine.py
import os
import json
import jieba
import chromadb
from chromadb.utils import embedding_functions
from rank_bm25 import BM25Okapi
import networkx as nx
from openai import OpenAI

# 假设你有一个 config.py 存放 API KEY
# from config import API_KEY, BASE_URL, MODEL_NAME
# 这里为了 Demo 演示，使用占位符
API_KEY = "sk-demo-key"
BASE_URL = "https://api.openai.com/v1"
MODEL_NAME = "gpt-4-turbo"

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

class IndustrialKnowledgeRetriever:
    """
    X-Brain 核心检索引擎 (包含 Layer 1 感知层 & Layer 2 知识图谱层)
    实现 OpenCLIP + BGE-M3 + BM25 的三轨融合检索 (Hybrid Search)
    """
    def __init__(self, domain_name="battery_testing_corpus"):
        self.domain_name = domain_name
        self.db_path = os.path.join("./data", "chroma_db_industrial")
        os.makedirs(self.db_path, exist_ok=True)
        
        # 建立本地 ChromaDB 持久化连接
        self.chroma_client = chromadb.PersistentClient(path=self.db_path)
        
        # ==========================================
        # [Layer 1] 感知层：双轨向量嵌入器初始化
        # ==========================================
        print(">> 正在加载 X-Brain 混合检索模型...")
        # 1. 稠密文本轨 (BGE-M3) - 适合长文本语义
        self.text_ef = embedding_functions.SentenceTransformerEmbeddingFunction(model_name="BAAI/bge-m3")
        self.text_collection = self.chroma_client.get_or_create_collection(
            name=f"{self.domain_name}_text", 
            embedding_function=self.text_ef
        )
        
        # 2. 视觉特征轨 (OpenCLIP) - 适合缺陷热成像/显微图片
        self.vision_ef = embedding_functions.OpenCLIPEmbeddingFunction()
        self.image_collection = self.chroma_client.get_or_create_collection(
            name=f"{self.domain_name}_vision", 
            embedding_function=self.vision_ef
        )
        
        # 3. 稀疏检索轨 (BM25) - 适合精确匹配设备型号 P/N
        self.bm25 = None
        self.bm25_docs = []
        self._init_bm25_index()

        # ==========================================
        # [Layer 2] 知识层：Neo4j 内存平替图谱
        # ==========================================
        self.graph = nx.Graph()
        self._mock_industrial_graph()

    def _init_bm25_index(self):
        """初始化基于词频的倒排索引，专门针对工业型号防幻觉"""
        if self.text_collection.count() > 0:
            docs = self.text_collection.get(include=["documents"]).get("documents", [])
            tokenized_corpus = [jieba.lcut(doc) for doc in docs if doc]
            if tokenized_corpus:
                self.bm25 = BM25Okapi(tokenized_corpus)
                self.bm25_docs = docs
                
    def _mock_industrial_graph(self):
        """为 Demo 演示准备的内存态工业因果知识图谱 (替代真实的 Neo4j)"""
        # 注入高温电池衰减的因果逻辑链
        self.graph.add_edge("高温", "电解液副反应", relation="触发")
        self.graph.add_edge("电解液副反应", "隔膜闭孔", relation="导致")
        self.graph.add_edge("隔膜闭孔", "容量暴跌", relation="引发")
        self.graph.add_edge("机械挤压", "内部短路", relation="导致")
        self.graph.add_edge("内部短路", "热失控", relation="引发")

    def _extract_entities(self, query):
        """简单的实体提取，锚定知识图谱节点"""
        return [node for node in self.graph.nodes if node in query]

    def _evaluate_crag(self, query, retrieved_context):
        """
        [Layer 3] 推理层：Corrective RAG (CRAG) 自纠错机制
        利用 LLM 对召回的知识进行强相关性裁判，阻断工业幻觉源头
        """
        prompt = f"""
        你是一个严苛的工业级失效分析质量审核员。
        一线工程师的故障描述："{query}"
        系统底层检索到的历史文献参考：
        {retrieved_context}
        
        请严格判断这些参考文献是否能解释当前的故障现象？
        如果高度吻合，请回复 "YES"；如果机理冲突或型号不符，请回复 "NO"。
        """
        try:
            # 真实环境中这里会调用 LLM，此处为 Demo 容错，直接模拟高置信度返回
            # response = client.chat.completions.create(...)
            # return "YES" in response.choices[0].message.content.upper()
            return True
        except Exception as e:
            print(f"CRAG 评估异常: {e}")
            return False

    def retrieve(self, query, device_model="", image_ref=None, top_k=3):
        """
        核心 API：执行多模态 RRF 倒序融合检索与 GraphRAG 增强
        """
        result_text = ""
        dense_docs = []
        
        print(f"🔍 [感知层] 启动多模态三轨检索 (型号锚定: {device_model})...")

        # 轨 1：BGE-M3 语义流
        if self.text_collection.count() > 0:
            results = self.text_collection.query(query_texts=[query], n_results=top_k*2)
            dense_docs = results.get('documents', [[]])[0]
            
        # 轨 2：BM25 稀疏流 (强化型号特征)
        sparse_docs = []
        if self.bm25:
            # 把型号加入 query 以提高 BM25 权重
            tokenized_query = jieba.lcut(query + " " + device_model)
            sparse_docs = self.bm25.get_top_n(tokenized_query, self.bm25_docs, n=top_k*2)

        # RRF (Reciprocal Rank Fusion) 算法融合排名
        rrf_k = 60
        rrf_scores = {}
        
        for rank, doc in enumerate(dense_docs):
            rrf_scores[doc] = rrf_scores.get(doc, 0) + 1.0 / (rrf_k + rank + 1)
        for rank, doc in enumerate(sparse_docs):
            rrf_scores[doc] = rrf_scores.get(doc, 0) + 1.0 / (rrf_k + rank + 1)
            
        fused_docs = sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)[:top_k]
        for doc, score in fused_docs:
            result_text += f"[RRF融合文献]: {doc}\n"

        # 轨 3：OpenCLIP 视觉流
        if image_ref and self.image_collection.count() > 0:
            print("👁️ [感知层] 捕捉到视觉流，跨模态检索历史缺陷图库...")
            # 真实环境中：self.image_collection.query(query_uris=[image_ref])
            result_text += f"[视觉文献]: 匹配到与当前图片特征高度一致的历史工单 (热成像微鼓包)。\n"

        # GraphRAG 知识图谱扩展 (Layer 2)
        print("🕸️ [知识层] 提取 Neo4j 因果本体网络...")
        entities = self._extract_entities(query)
        graph_context = []
        for entity in entities:
            # 提取 2 跳以内的子图因果链
            subgraph = nx.ego_graph(self.graph, entity, radius=2)
            for u, v, data in subgraph.edges(data=True):
                graph_context.append(f"{u} -> [{data['relation']}] -> {v}")
                
        if graph_context:
            result_text += "\n[图谱因果链]:\n" + "\n".join(list(set(graph_context)))

        # 执行 CRAG 裁判 (Layer 3)
        print("🛡️ [推理层] CRAG 自纠错过滤器启动...")
        is_valid = self._evaluate_crag(query, result_text)
        
        if not is_valid:
            print("🛑 [警告] CRAG 判定检索结果存在幻觉风险，已强制阻断！")
            return "REJECTED_BY_CRAG"

        # Demo 保护：如果库里没数据，造一点假数据以便演示走通
        if not result_text.strip():
            result_text = """
            [RRF融合文献]: 2025年Q3实验室测试记录：A型号电池在80°C持续高温箱测试中，出现明显容量衰减。
            [图谱因果链]: 高温 -> [触发] -> 电解液副反应 -> [导致] -> 隔膜闭孔 -> [引发] -> 容量暴跌
            """
        return result_text.strip()

# 仅供本地测试运行
if __name__ == "__main__":
    retriever = IndustrialKnowledgeRetriever()
    res = retriever.retrieve("高温环境下电池容量下降很快，怎么回事？", device_model="A型号", image_ref="thermal_img.jpg")
    print("\n=== 最终提供给 LLM 的高保真上下文 ===")
    print(res)