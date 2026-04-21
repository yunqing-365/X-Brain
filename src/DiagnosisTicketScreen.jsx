// src/DiagnosisTicketScreen.jsx
import React, { useState, useEffect } from 'react';
import { ClipboardList, CheckCircle, ArrowUpRight, Brain, Database, Zap, RefreshCw, Layers, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const DiagnosisTicketScreen = ({ onRestart }) => {
  const [evolutionStatus, setEvolutionStatus] = useState('idle'); // idle, processing, evolved
  const [logs, setLogs] = useState([]);
  
  // 模拟图谱权重演化数据
  const initialGraphData = [
    { round: 1, weights: 40 },
    { round: 2, weights: 45 },
    { round: 3, weights: 42 },
    { round: 4, weights: 58 },
    { round: 5, weights: 65 },
  ];
  const [graphData, setGraphData] = useState(initialGraphData);

  const addLog = (msg) => setLogs(prev => [...prev, msg]);

  const handleConfirmClosure = () => {
    setEvolutionStatus('processing');
    setLogs([]);

    // 模拟双轨记忆折叠算法的逻辑流
    setTimeout(() => addLog('>> [情节记忆轨] 正在固化本次排查上下文 (ID: WO-20260421)...'), 500);
    setTimeout(() => addLog('>> [系统] 样本积累已达阈值，触发“深夜反思”演化机制...'), 1500);
    setTimeout(() => addLog('>> [LLM 提炼] 正在剥离个案噪音，凝练共性因果机理...'), 2500);
    
    setTimeout(() => {
      // 模拟图谱权重上涨
      const newData = [...graphData, { round: 6, weights: 92 }];
      setGraphData(newData);
      addLog('>> [新知入库] 识别到强物理关联：[高温] -> [隔膜热闭合] -> [容量骤降]');
    }, 4000);

    setTimeout(() => addLog('>> [Neo4j] 永久更新图谱节点权重，关联强度提升 35%。'), 5000);
    
    setTimeout(() => {
      addLog('>> [SUCCESS] 知识资产进化完成！该经验已转化为全院共享模型。');
      setEvolutionStatus('evolved');
    }, 6000);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-black overflow-hidden p-6 font-sans">
      {/* 极简背景纹理 */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>
      
      <div className="relative max-w-6xl w-full bg-[#111] border border-[#333] rounded-2xl p-8 md:p-10 shadow-2xl flex flex-col">
        
        {/* 头部 */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#333]">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#86BC25]/10 border border-[#86BC25]/20 rounded-xl">
              <ClipboardList className="w-8 h-8 text-[#86BC25]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">诊断建议工单与图谱自演化</h1>
              <p className="text-gray-500 text-sm mt-1 flex items-center font-mono">
                <ShieldCheck className="w-4 h-4 mr-1 text-[#86BC25]" /> Evidence-Based Reasoning | Knowledge Self-Evolution
              </p>
            </div>
          </div>
          <button onClick={onRestart} className="text-sm text-gray-500 hover:text-[#86BC25] transition-colors border border-[#333] hover:border-[#86BC25]/50 px-4 py-2 rounded-lg">
            重置分析流程
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          
          {/* 左侧：工单详情 */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="bg-[#0a0a0a] border border-[#333] rounded-xl p-6 relative overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-gray-300 uppercase tracking-widest flex items-center">
                    <Zap className="w-4 h-4 mr-2 text-amber-500" /> AI 诊断建议方案
                </h3>
                <span className="text-[10px] bg-[#333] text-gray-400 px-2 py-1 rounded">WO-20260421</span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-4 bg-[#111] rounded-lg border-l-4 border-[#86BC25]">
                  <p className="text-xs text-gray-500 mb-1">根因定位 (Root Cause)</p>
                  <p className="text-sm text-white leading-relaxed">高温环境触发电解液分解副反应，生成高粘度聚合物。建议重点核查 [隔膜微孔闭合度]。</p>
                </div>
                
                <div className="p-4 bg-[#111] rounded-lg border-l-4 border-blue-500">
                  <p className="text-xs text-gray-500 mb-1">排查行动建议 (Action Plan)</p>
                  <ul className="text-sm text-white list-disc list-inside space-y-1">
                    <li>提取 A 样电解液进行气相色谱 (GC) 分析</li>
                    <li>对受损区域进行扫描电镜 (SEM) 采样</li>
                  </ul>
                </div>
              </div>

              <button 
                onClick={handleConfirmClosure} 
                disabled={evolutionStatus === 'processing' || evolutionStatus === 'evolved'}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all duration-300 ${
                    evolutionStatus === 'idle' 
                    ? 'bg-[#86BC25] hover:bg-[#435E12] text-black shadow-[0_0_20px_rgba(134,188,37,0.3)]' 
                    : evolutionStatus === 'evolved'
                    ? 'bg-blue-900/20 border border-blue-500/50 text-blue-400 cursor-default'
                    : 'bg-[#222] text-gray-500 cursor-wait'
                }`}
              >
                {evolutionStatus === 'idle' && <><CheckCircle className="w-5 h-5" /> <span>核实结论并确认结案</span></>}
                {evolutionStatus === 'processing' && <><RefreshCw className="w-5 h-5 animate-spin" /> <span>双轨记忆演化中...</span></>}
                {evolutionStatus === 'evolved' && <><Brain className="w-5 h-5" /> <span>新知识已固化至图谱</span></>}
              </button>
            </div>

            {/* 演化日志 */}
            <div className="flex-1 bg-black rounded-xl border border-[#333] p-5 overflow-y-auto max-h-64 shadow-inner">
              <h3 className="text-xs font-bold text-gray-600 uppercase tracking-widest mb-3 flex items-center">
                <RefreshCw className="w-3 h-3 mr-2" /> Evolutionary Logic Logs
              </h3>
              <div className="space-y-2">
                {logs.map((log, i) => (
                  <p key={i} className={`text-[11px] font-mono leading-relaxed ${log.includes('SUCCESS') ? 'text-[#86BC25] font-bold' : log.includes('新知') ? 'text-blue-400 font-bold' : 'text-gray-500'}`}>
                    {log}
                  </p>
                ))}
                {evolutionStatus === 'processing' && <p className="text-xs font-mono text-[#86BC25]/50 animate-pulse">_</p>}
              </div>
            </div>
          </div>

          {/* 右侧：可视化图表与知识自生长 */}
          <div className="lg:col-span-7 bg-[#0a0a0a] border border-[#333] rounded-xl p-6 relative flex flex-col">
            
            {/* 知识图谱权重演化可视化 */}
            <div className="mb-8 flex-1">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-gray-300 flex items-center">
                    <ArrowUpRight className="w-4 h-4 mr-2 text-[#86BC25]" />
                    工业大脑：知识节点强度演化 (Episodic -&gt; Semantic)
                </h3>
                <div className="flex space-x-4 text-[10px]">
                    <div className="flex items-center text-gray-500"><div className="w-2 h-2 bg-[#333] mr-1"></div> 历史经验</div>
                    <div className="flex items-center text-[#86BC25]"><div className="w-2 h-2 bg-[#86BC25] mr-1"></div> 演化增强</div>
                </div>
              </div>
              
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={graphData}>
                    <defs>
                      <linearGradient id="colorWeights" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#86BC25" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#86BC25" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="round" hide />
                    <YAxis hide domain={[0, 100]} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }}
                        itemStyle={{ color: '#86BC25' }}
                        labelFormatter={() => "演化阶段"}
                    />
                    <Area type="monotone" dataKey="weights" stroke="#86BC25" strokeWidth={4} fillOpacity={1} fill="url(#colorWeights)" animationDuration={1000} />
                    <ReferenceLine y={evolutionStatus === 'evolved' ? 92 : 0} stroke="#86BC25" strokeDasharray="5 5" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 图谱演化漏斗示意 */}
            <div className="relative mt-4 p-6 bg-[#111] rounded-xl border border-[#333]">
              <div className="flex justify-around items-center">
                <div className="flex flex-col items-center">
                    <div className="p-3 bg-[#222] rounded-full mb-2"><Layers className="w-6 h-6 text-gray-500" /></div>
                    <p className="text-[10px] text-gray-500">碎片的排故记录</p>
                    <p className="text-xs font-bold text-gray-400">情节记忆库</p>
                </div>
                <div className={`transition-all duration-1000 ${evolutionStatus === 'processing' ? 'animate-pulse scale-110 text-[#86BC25]' : 'text-[#333]'}`}>
                    <RefreshCw className={`w-8 h-8 ${evolutionStatus === 'processing' ? 'animate-spin' : ''}`} />
                </div>
                <div className="flex flex-col items-center">
                    <div className={`p-3 rounded-full mb-2 transition-colors duration-500 ${evolutionStatus === 'evolved' ? 'bg-[#86BC25]/20' : 'bg-[#222]'}`}>
                        <Database className={`w-6 h-6 ${evolutionStatus === 'evolved' ? 'text-[#86BC25]' : 'text-gray-500'}`} />
                    </div>
                    <p className="text-[10px] text-gray-500">固化的机理图谱</p>
                    <p className={`text-xs font-bold ${evolutionStatus === 'evolved' ? 'text-[#86BC25]' : 'text-gray-400'}`}>语义本体库</p>
                </div>
              </div>
              
              {evolutionStatus === 'evolved' && (
                <div className="absolute inset-0 bg-[#86BC25]/5 flex items-center justify-center rounded-xl backdrop-blur-[2px] transition-all border border-[#86BC25]/20">
                    <div className="text-center">
                        <CheckCircle className="w-10 h-10 text-[#86BC25] mx-auto mb-2" />
                        <p className="text-sm font-bold text-white">图谱自生长飞轮已开启</p>
                    </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisTicketScreen;