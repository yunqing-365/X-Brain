# X-Brain: 工业大脑 —— 智能失效分析平台

**2026 德勤数字化精英挑战赛 (Deloitte Digital Camp) | TEAM #A 作品**

---

## 1. 项目愿景 🌌
**X-Brain** 并非简单的文档检索库，而是一个融合**跨模态感知**、**图谱级严密因果推理**，并具备**双轨记忆自演化能力**的可计算工业生命体。

本项目针对工业研发中“数据孤岛”、“因果逻辑缺失”、“隐性经验流失”三大痛点，构建了基于知识图谱的智能失效分析体系，实现从“被动排障”到“预警设计”的范式跃迁。

---

## 2. 核心技术壁垒 🛠️

### 🧱 Layer 1: 文档感知层 (Perception)
* **三轨混合检索**：融合 OpenCLIP（视觉特征）、BGE-M3（语义向量）与 BM25（型号精确锚定）。
* **多模态对齐**：支持“以图搜理”，通过一张缺陷照片即可召回历史机理报告。

### 🕸️ Layer 2: 知识图谱层 (Knowledge)
* **GraphRAG 架构**：结合 **Neo4j** 的确定性物理关联与 **ChromaDB** 的非结构化细节。
* **因果溯源**：自动还原“现象 -> 机理 -> 方案”的严密物理因果链。

### 🛡️ Layer 3: 智能推理层 (Reasoning)
* **CRAG 防幻觉机制**：引入 **Corrective RAG** 自纠错评估器。
* **高可靠性**：对检索节点进行严苛打分，确保每一项检测建议都有据可查，满足工业审计要求。

### 🧠 Layer 4: 反馈交互层 (Evolution)
* **双轨记忆折叠算法**：模拟人类认知科学，将单次排障记录（情节记忆）自动提炼为通用机理节点（语义记忆）。
* **无感自生长**：随着工单结案，知识库实现自动化扩容与逻辑强化。

---

## 3. 技术栈预览 💻

| 模块 | 技术实现 |
| :--- | :--- |
| **前端** | React 19, Vite, TailwindCSS, Recharts, Lucide Icons |
| **后端** | FastAPI (Python 3.13), ChromaDB, NetworkX |
| **算法** | OpenCLIP, BGE-M3 (BAAI), GPT-4o / DeepSeek |

---

## 4. 快速启动 🚀

### 5.1 后端引擎启动
```bash
# 进入后端目录
cd ai-echo-backend

# 安装必要依赖
pip install fastapi uvicorn chromadb rank_bm25 networkx jieba openai

# 启动 API 服务
python main.py
