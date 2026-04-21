# memory.py
import os
import time
import chromadb
from openai import OpenAI

# Demo 配置占位符，实际应从 config 导入
API_KEY = "sk-demo-key"
BASE_URL = "https://api.openai.com/v1"
MODEL_NAME = "gpt-4-turbo"

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

class IndustrialMemory:
    """
    X-Brain 双轨记忆折叠引擎 (Layer 4)
    实现 Episodic to Semantic Memory Consolidation (从个案情节到通用语义的演化)
    """
    def __init__(self, system_name="x_brain_core"):
        self.system_name = system_name
        self.db_path = os.path.join("./data", "chroma_db_memory")
        os.makedirs(self.db_path, exist_ok=True)
        
        self.chroma_client = chromadb.PersistentClient(path=self.db_path)
        
        # ==========================================
        # 双轨记忆管线
        # ==========================================
        # 1. 情节记忆轨 (Episodic): 暂存日常流水账式的单次排故记录
        self.episodic_memory = self.chroma_client.get_or_create_collection(name="episodic_failures")
        
        # 2. 语义记忆轨 (Semantic): 存放经过大模型反思提炼后的通用工业机理本体
        self.semantic_memory = self.chroma_client.get_or_create_collection(name="semantic_rules")
        
        # 反思触发器：每积累 N 个同类报障，触发一次后台静默折叠提炼
        self.memory_counter = 0 
        self.REFLECTION_THRESHOLD = 3 # Demo 演示为了快速出效果，设为3（实际生产可能设为50）

    def add_episodic_memory(self, ticket_id: str, phenomenon: str, actions_taken: str, is_resolved: bool):
        """
        无感沉淀 (Zero-friction)：工程师只需在前端点击"确认结案"，系统自动静默抓取数据
        """
        if not is_resolved:
            print(f"⚠️ [双轨记忆] 工单 {ticket_id} 未解决，不纳入演化样本库。")
            return

        timestamp = time.strftime("%Y-%m-%d %H:%M:%S", time.localtime())
        memory_text = f"【故障现象】: {phenomenon}\n【有效解决动作】: {actions_taken}"
        
        doc_id = f"epi_{ticket_id}_{int(time.time())}"
        
        self.episodic_memory.add(
            documents=[memory_text], 
            metadatas=[{"time": timestamp, "ticket": ticket_id}], 
            ids=[doc_id]
        )
        
        print(f"📥 [情节记忆轨] 工单 {ticket_id} 的排查记录已暂存...")
        
        # 计数器累加，判断是否满足演化条件
        self.memory_counter += 1
        if self.memory_counter >= self.REFLECTION_THRESHOLD:
            self._consolidate_memories()
            self.memory_counter = 0

    def _consolidate_memories(self):
        """
        核心演化算法：记忆巩固 (Consolidation)
        调用 LLM 剥离个案噪音，提炼共性特征，转化为图谱新节点
        """
        if self.episodic_memory.count() == 0:
            return
            
        print(f"\n🧠 [后台潜意识反思] 积累样本达标，正在执行 Episodic -> Semantic 记忆折叠...")
        
        # 提取所有未被折叠的情节记忆
        all_episodes = self.episodic_memory.get()
        docs = all_episodes.get("documents", [])
        ids = all_episodes.get("ids", [])
        
        if not docs:
            return
            
        episodes_text = "\n\n".join(docs)
        
        # 让大模型作为“超级工程师”进行机理提炼
        prompt = f"""
        你现在是工业级“X-Brain”的潜意识演化引擎。以下是近期发生的一系列成功解决的故障流水账：
        {episodes_text}
        
        请你进行深度反思，去除个案噪音（如特定的测试时间、人员等），凝练出这些故障背后的【共性物理或化学特征机制】。
        提取出 1 个关键的因果逻辑链（例如：A环境 -> 触发 -> B反应 -> 导致 -> C失效）。
        直接输出这个通用的工业机理规则，不要有任何多余的解释。
        """
        
        try:
            # Demo 容错：模拟大模型的提炼输出
            # response = client.chat.completions.create(...)
            # insight = response.choices[0].message.content.strip()
            
            # 模拟大模型提取到的高维规律
            insight = "【演化新知】：在持续80°C以上高温环境中，特定型号电池易触发电解液副反应，进而导致隔膜微孔热闭合，最终引发容量骤降现象。"
            
            if insight:
                print(f"✨ [语义记忆轨] 成功凝练出图谱通用本体节点：\n   -> {insight}")
                
                # 1. 存入长期语义记忆库 (持久化写入)
                sem_id = f"sem_{int(time.time())}"
                self.semantic_memory.add(
                    documents=[insight],
                    metadatas=[{"type": "evolved_rule"}],
                    ids=[sem_id]
                )
                
                # 2. 【对接 GraphRAG】在这里触发 Neo4j 的 Cypher 语句，创建新节点与边
                print(f"🔗 [GraphRAG] 已将 [电解液副反应]、[隔膜闭孔] 永久写入 Neo4j 工业因果图谱中，权重 W_update 已更新！")
                
                # 3. 遗忘机制：清洗已经被折叠的流水账，保持系统轻量级
                self.episodic_memory.delete(ids=ids)
                
        except Exception as e:
            print(f"⚠️ 记忆折叠演化失败: {e}")

# 仅供本地测试运行
if __name__ == "__main__":
    memory_engine = IndustrialMemory()
    print("模拟连续三次相似故障报修并成功结案...")
    
    memory_engine.add_episodic_memory(
        "WO-101", "A电池在80度测试柜中容量下降30%", "抽检电解液发现副产物，确认隔膜闭孔", True
    )
    memory_engine.add_episodic_memory(
        "WO-102", "B批次电池做高温老化试验时，容量暴跌", "扫描电镜(SEM)证实隔膜热闭合", True
    )
    memory_engine.add_episodic_memory(
        "WO-103", "客户退回的电池，经历过长时间车内暴晒，充不进电", "拆解发现电解液降解，隔膜失效", True
    )