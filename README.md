X-Brain: 工业大脑 —— 智能失效分析平台
2026 德勤数字化精英挑战赛 (Deloitte Digital Camp) | TEAM A 作品

1. 项目简介
X-Brain 并非简单的文档检索库，而是一个融合跨模态感知、图谱级严密因果推理，并具备双轨记忆自演化能力的可计算工业生命体。

本项目针对工业研发中数据孤岛、因果逻辑缺失、专家经验极易流失三大困境，构建了基于知识图谱的智能失效分析体系，实现从“被动排障”到“预警设计”的范式跃迁。

2. 核心技术壁垒
感知层 (Layer 1): 三轨混合检索 —— 融合 OpenCLIP（视觉特征）、BGE-M3（语义向量）与 BM25（型号精确锚定），通过 RRF 算法打破图文知识孤岛。

知识层 (Layer 2): 双驱图谱架构 —— 利用 GraphRAG 技术，结合 Neo4j 的确定性物理关联与 ChromaDB 的非结构化细节，还原“现象->机理->方案”的因果链。

推理层 (Layer 3): CRAG 防幻觉机制 —— 引入 Corrective RAG 自纠错评估器，对检索节点进行严苛打分，阻断工业级幻觉，确保分析结果的高保真度。

反馈层 (Layer 4): 双轨记忆演化 —— 模拟人类认知科学，将日常排障记录（情节记忆）自动提炼为通用机理节点（语义记忆），实现知识库的无感自生长。

3. 技术栈
前端: React 19, Vite, TailwindCSS (现代工业风 UI)

后端: FastAPI (Python 3.13), ChromaDB (向量数据库), NetworkX (内存图谱推理)

算法/模型: OpenCLIP, BGE-M3, GPT-4o / DeepSeek (本地私有化部署方案)

4. 项目结构
Bash
x-brain-demo/
├── ai-echo-backend/      # 后端核心引擎
│   ├── main.py           # API 聚合网关
│   ├── rag_engine.py     # 多模态检索与图谱推理引擎
│   └── memory.py         # 双轨记忆折叠算法实现
├── src/                  # 前端 React 源代码
│   ├── DataInputScreen.jsx      # 多模态缺陷感知提报台
│   ├── OracleValuationScreen.jsx # 推理校验与 CRAG 评估界面
│   └── DiagnosisTicketScreen.jsx # 诊断建议与知识演化界面
├── index.html            # 网页入口
└── package.json          # 前端依赖配置
5. 快速启动
5.1 后端启动
Bash
# 安装依赖
pip install fastapi uvicorn chromadb rank_bm25 networkx jieba openai

# 启动服务
python main.py
5.2 前端启动
Bash
# 安装依赖
npm install

# 启动开发环境
npm run dev
6. 核心业务场景演示
案例：新型电池高温测试异常容量衰减深度分析

多模态接报: 工程师上传电池热成像鼓包图片。

因果推理: 系统自动识别因果链：[高温] -> 触发 -> [电解液副反应] -> 导致 -> [隔膜闭孔] -> 引发 -> [容量暴跌]。

智能工单: 自动生成《检测建议》，推荐进行气相色谱分析与 SEM 扫描。

知识沉淀: 专家结案后，该经验自动固化为企业核心数字资产。

7. 许可说明
本项目仅用于 2026 Deloitte Digital Camp 参赛演示，不得侵犯任何第三方的专利权或著作权。
