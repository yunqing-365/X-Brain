// src/OracleValuationScreen.jsx
import React, { useState, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Activity, ShieldCheck, FileText, Calculator, Network, CheckCircle2, AlertTriangle } from 'lucide-react';

const OracleValuationScreen = ({ assetData, assetCategory, deviceModel, onNext }) => {
  const [isCalculating, setIsCalculating] = useState(true);
  const [calcStep, setCalcStep] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [validationResult, setValidationResult] = useState(null);

  // 初始化雷达图指标 (全零状态)
  const initialData = [
    { subject: '多模态语义匹配度', score: 0, fullMark: 100 },
    { subject: '历史工单支撑度', score: 0, fullMark: 100 },
    { subject: '因果链完整度', score: 0, fullMark: 100 },
    { subject: '型号参数吻合度', score: 0, fullMark: 100 },
    { subject: 'CRAG 防幻觉可信度', score: 0, fullMark: 100 },
  ];

  useEffect(() => {
    setChartData(initialData);

    // 模拟工业大模型底层的推理步骤
    const steps = [
      '提取失效上下文与设备锚点参数...',
      '检索历史高置信度失效报告 (RRF 融合)...',
      '从 Neo4j 提取相关的因果拓扑子图...',
      '触发 CRAG 事实一致性校验...',
      '生成《检测建议与改进工单》草稿...'
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < steps.length) {
        setCalcStep(current);
        current++;
      }
    }, 1000); // 控制动画节奏

    // 模拟后端 API 返回真实数据
    const fetchInferenceResult = () => {
        // 这里模拟后端经过复杂运算后返回的结果
        const resultData = {
            status: "success",
            crag_score: 94.5, // 极高的可信度
            graph_path: "[高温] -> 触发 -> [电解液副反应] -> 导致 -> [隔膜闭孔] -> 引发 -> [容量暴跌]",
            metrics: [
                { subject: "多模态语义匹配度", score: 92 },
                { subject: "历史工单支撑度", score: 88 },
                { subject: "因果链完整度", score: 95 },
                { subject: "型号参数吻合度", score: 98 },
                { subject: "CRAG 防幻觉可信度", score: 94.5 },
            ]
        };

        setTimeout(() => {
          clearInterval(interval);
          setValidationResult(resultData);
          setChartData(resultData.metrics);
          setIsCalculating(false);
        }, 5500);
    };

    fetchInferenceResult();
    return () => clearInterval(interval);
  }, [assetData, deviceModel]);

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#000000] overflow-hidden p-6 font-sans">
      {/* 背景氛围光 */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#86BC25]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative max-w-6xl w-full bg-[#111111]/80 backdrop-blur-2xl border border-[#333] rounded-2xl p-8 md:p-10 shadow-2xl flex flex-col h-[85vh]">
        
        {/* 头部标题区 */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#333]">
          <div className="flex items-center space-x-4">
            <div className={`p-3 border rounded-xl ${isCalculating ? 'bg-[#86BC25]/10 border-[#86BC25]/30 animate-pulse' : 'bg-[#86BC25]/20 border-[#86BC25]/50'}`}>
              <Network className="w-8 h-8 text-[#86BC25]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-wide">智能推理与防幻觉检验 (Layer 2 & 3)</h1>
              <p className="text-gray-500 text-sm mt-1 flex items-center font-mono">
                <Calculator className="w-4 h-4 mr-1 text-[#86BC25]" /> CRAG Engine Active | Neo4j Graph Connected
              </p>
            </div>
          </div>
          
          <div className={`px-4 py-2 rounded-lg border text-sm font-bold flex items-center transition-all duration-500 ${isCalculating ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' : 'bg-[#86BC25]/10 border-[#86BC25]/50 text-[#86BC25]'}`}>
            {isCalculating ? <Activity className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle2 className="w-4 h-4 mr-2" />}
            {isCalculating ? '推理引擎全速运转中...' : '事实校验通过 (Verified)'}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 flex-1 overflow-hidden">
          
          {/* 左侧：雷达图展示区 */}
          <div className="bg-[#0a0a0a] rounded-xl border border-[#333] p-6 flex flex-col relative group">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center text-[#86BC25]">
              <Activity className="w-4 h-4 mr-2" />
              综合可靠性评估矩阵
            </h3>
            
            <div className="flex-1 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                  <PolarGrid stroke="#333" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#86BC25', borderRadius: '8px', color: '#fff' }} itemStyle={{ color: '#86BC25' }} />
                  <Radar name="置信度" dataKey="score" stroke="#86BC25" strokeWidth={2} fill="#86BC25" fillOpacity={isCalculating ? 0.1 : 0.3} className="transition-all duration-1000 ease-out" />
                </RadarChart>
              </ResponsiveContainer>
              
              {/* 扫描动画遮罩 */}
              {isCalculating && (
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#86BC25]/5 to-transparent bg-[length:100%_200%] animate-[scan_2s_linear_infinite] pointer-events-none rounded-xl"></div>
              )}
            </div>
          </div>

          {/* 右侧：日志与校验凭证 */}
          <div className="flex flex-col space-y-6">
            
            {/* 推理日志框 */}
            <div className="bg-[#000] rounded-xl border border-[#333] p-6 h-48 overflow-hidden relative">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 border-b border-[#333] pb-2">
                CRAG Reasoning Logs
              </h3>
              <div className="space-y-3 font-mono text-sm">
                {[
                  `锚定设备型号 [${deviceModel || 'N/A'}]...`,
                  '检索历史高置信度失效报告 (RRF 融合)...',
                  '从 Neo4j 提取相关的因果拓扑子图...',
                  '触发 CRAG 事实一致性校验...',
                  '生成《检测建议与改进工单》草稿...'
                ].map((step, index) => (
                  <div key={index} className={`transition-all duration-300 ${index === calcStep ? 'text-[#86BC25] animate-pulse font-bold' : index < calcStep ? 'text-gray-600' : 'opacity-0'}`}>
                    {index < calcStep ? '[PASS] ' : '>> '} {step}
                  </div>
                ))}
              </div>
            </div>

            {/* 校验凭证卡片 */}
            <div className={`flex-1 bg-[#0a0a0a] border rounded-xl p-6 relative overflow-hidden transition-all duration-700 transform ${isCalculating ? 'translate-y-10 opacity-0 blur-sm' : 'translate-y-0 opacity-100 blur-none border-[#86BC25]/40 shadow-[0_0_30px_rgba(134,188,37,0.05)]'}`}>
              
              <ShieldCheck className="absolute -bottom-6 -right-6 w-48 h-48 rotate-12 text-[#86BC25]/5" />
              
              <div className="flex justify-between items-start mb-6 border-b border-[#333] pb-4">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-[#86BC25]" /> 
                    高保真图谱知识凭证
                  </h2>
                  <p className="text-xs font-mono mt-1 text-[#86BC25]/70">EVALUATOR: CORRECTIVE-RAG ENGINE</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-white">
                    {validationResult?.crag_score} <span className="text-lg text-[#86BC25]">/ 100</span>
                  </div>
                  <p className="text-xs text-gray-500 uppercase mt-1">相关性综合得分</p>
                </div>
              </div>

              {/* 提取的核心因果链 */}
              <div className="mb-6 relative z-10">
                <p className="text-xs text-gray-500 uppercase mb-2 flex items-center">
                  <Network className="w-4 h-4 mr-1" /> 提取的核心图谱逻辑链 (Graph Path)
                </p>
                <div className="p-3 bg-[#111] border border-[#333] rounded-lg text-sm text-gray-300 font-mono leading-relaxed">
                  {validationResult?.graph_path}
                </div>
              </div>

              <button 
                onClick={onNext}
                className="w-full py-4 border rounded-xl font-bold transition-all flex items-center justify-center relative z-10 bg-[#86BC25]/10 hover:bg-[#86BC25]/20 border-[#86BC25]/50 text-[#86BC25] shadow-[0_0_15px_rgba(134,188,37,0.1)] hover:shadow-[0_0_25px_rgba(134,188,37,0.2)]"
              >
                校验通过，生成派发工单 <Activity className="w-4 h-4 ml-2" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OracleValuationScreen;