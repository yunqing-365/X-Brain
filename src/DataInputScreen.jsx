// src/DataInputScreen.jsx
import React, { useState, useRef } from 'react';
import { UploadCloud, Cpu, Database, PlayCircle, ShieldCheck, Server, Activity } from 'lucide-react';

const DataInputScreen = ({ onComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  
  const [assetCategory, setAssetCategory] = useState('image'); // 默认展示图片排障
  const [inputText, setInputText] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  // 一键填入演示数据
  const handleViewDemo = () => {
    setAssetCategory('image');
    setDeviceModel('P/N: BAT-80C-Pro');
    setInputText('在80°C极限高温老化箱测试中，该批次电芯出现异常容量衰减，且热成像显示边缘有微鼓包现象。');
    setSelectedImage('battery_thermal_defect.jpg');
    // 延迟半秒自动触发
    setTimeout(() => processData(), 500);
  };

  const processData = () => {
    if (assetCategory === 'text' && !inputText) return alert("请输入故障现象描述");
    if (assetCategory === 'image' && !selectedImage) return alert("请上传缺陷或热成像图片");
    if (!deviceModel) return alert("请输入设备/零件型号");

    setIsProcessing(true);
    setProgress(0);
    
    // 模拟 X-Brain Layer 1 & 2 的多模态检索引擎日志
    const steps = [];
    steps.push({ p: 15, text: '[网关] 接收到工业端报障请求，正在唤醒 X-Brain...' });
    
    if (assetCategory === 'image') {
      steps.push({ p: 30, text: '[OpenCLIP 视觉轨] 正在提取缺陷图像高维特征...' });
      steps.push({ p: 45, text: '[OpenCLIP 视觉轨] 识别特征：热力分布异常、物理膨胀。' });
    }
    
    steps.push({ p: 60, text: '[BGE-M3 语义轨] 正在解析长文本语义向量...' });
    steps.push({ p: 75, text: `[BM25 稀疏轨] 锁定精确产品型号: ${deviceModel}` });
    steps.push({ p: 85, text: '[RRF 融合算法] 多模态特征融合排序中...' });
    steps.push({ p: 100, text: '[GraphRAG] 正在提取相关历史因果图谱子图...' });

    let current = 0;
    const interval = setInterval(() => {
      if (current < steps.length) {
        setProgress(steps[current].p);
        setStatusText(steps[current].text);
        current++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          // 带着数据进入下一页（推理与检验）
          onComplete(inputText, assetCategory, deviceModel);
        }, 1500);
      }
    }, 1000); // 每一秒跳一条日志，适合现场解说节奏
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-black p-6 font-sans">
      {/* 德勤绿色氛围光 */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#86BC25]/10 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="relative max-w-5xl w-full bg-[#111111]/90 backdrop-blur-2xl border border-[#333333] rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#333333]">
          <div className="flex items-center space-x-4">
            <div className="bg-[#86BC25]/20 p-2 rounded-lg border border-[#86BC25]/30">
                <Database className="w-8 h-8 text-[#86BC25]" />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-white tracking-wide">X-Brain 多模态故障感知平台</h1>
                <p className="text-sm text-gray-500 mt-1">打破图文语义壁垒 | 工业大脑数据入口</p>
            </div>
          </div>
          <button onClick={handleViewDemo} className="flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-lg hover:bg-blue-500/20 font-bold text-sm transition-colors">
            <PlayCircle className="w-4 h-4 mr-2" /> 载入比赛 Demo 场景
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            
            {/* 数据类型切换 */}
            <div className="flex space-x-2 bg-[#000000] p-1 rounded-xl border border-[#333333]">
              <button 
                onClick={() => setAssetCategory('image')} 
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${assetCategory === 'image' ? 'bg-[#1A1A1A] text-[#86BC25] border border-[#86BC25]/50 shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
              >
                缺陷图像+文本联合检索
              </button>
              <button 
                onClick={() => setAssetCategory('text')} 
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${assetCategory === 'text' ? 'bg-[#1A1A1A] text-[#86BC25] border border-[#86BC25]/50 shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
              >
                纯文本日志检索
              </button>
            </div>

            {/* 精确型号输入 (对应 BM25 轨) */}
            <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Device Model / 设备型号 (BM25 精确锚定)</label>
                <input 
                    type="text" 
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                    placeholder="如: BAT-80C-Pro"
                    className="w-full bg-[#0a0a0a] border border-[#333] rounded-lg p-3 text-white focus:outline-none focus:border-[#86BC25] transition-colors font-mono text-sm"
                />
            </div>

            {/* 图像上传区域 */}
            {assetCategory === 'image' && (
              <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Defect Image / 缺陷影像 (OpenCLIP 特征)</label>
                  <div 
                    className={`w-full h-32 bg-[#0a0a0a] border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors ${selectedImage ? 'border-[#86BC25] bg-[#86BC25]/5' : 'border-[#333] hover:border-[#555]'}`}
                    onClick={() => setSelectedImage('mock_image.jpg')}
                  >
                    {selectedImage ? (
                      <>
                        <ShieldCheck className="w-8 h-8 text-[#86BC25] mb-2" />
                        <p className="text-sm text-[#86BC25] font-bold">热成像图谱已载入显存</p>
                        <p className="text-xs text-gray-500 mt-1">{selectedImage}</p>
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-8 h-8 text-gray-500 mb-2" />
                        <p className="text-sm text-gray-300 font-bold">点击上传热成像或显微镜照片</p>
                        <p className="text-xs text-gray-500 mt-1">支持 PNG, JPG (最大 20MB)</p>
                      </>
                    )}
                  </div>
              </div>
            )}

            {/* 文本输入区域 */}
            <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Failure Description / 现象描述 (BGE-M3 语义)</label>
                <textarea 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="在此输入工程师现场观察到的故障现象描述..."
                    className="w-full h-24 bg-[#0a0a0a] border border-[#333] rounded-xl p-4 text-sm text-gray-300 focus:outline-none focus:border-[#86BC25] transition-colors resize-none leading-relaxed"
                />
            </div>

            <button 
              onClick={processData}
              disabled={isProcessing}
              className={`w-full py-4 font-black rounded-xl transition-all shadow-lg text-white flex items-center justify-center ${isProcessing ? 'bg-[#333] cursor-not-allowed' : 'bg-[#86BC25] hover:bg-[#435E12] hover:shadow-[#86BC25]/20'}`}
            >
              {isProcessing ? <><Activity className="w-5 h-5 mr-2 animate-spin"/> 混合检索管线运行中...</> : '触发 X-Brain 智能诊断分析'}
            </button>
          </div>

          {/* 右侧：底层日志控制台 */}
          <div className="bg-[#000000] rounded-xl border border-[#333] p-6 font-mono relative overflow-hidden flex flex-col">
             <div className="flex items-center justify-between text-xs mb-4 border-b border-[#333] pb-2 text-[#86BC25]">
                <div className="flex items-center"><Server className="w-4 h-4 mr-2" /> SYSTEM_RUNTIME_LOGS</div>
                <div className="text-gray-600">Hybrid Search Engine v1.0</div>
             </div>
             
             {isProcessing ? (
               <div className="space-y-4 relative z-10 flex-1">
                  <div className="flex justify-between text-xs text-[#86BC25]">
                    <span>{statusText}</span>
                    <span>{progress}%</span>
                  </div>
                  {/* 进度条 */}
                  <div className="w-full bg-[#1a1a1a] h-1 rounded-full overflow-hidden">
                    <div className="h-full bg-[#86BC25] transition-all duration-500 shadow-[0_0_10px_#86BC25]" style={{width: `${progress}%`}}></div>
                  </div>
                  
                  {/* 动态日志流阵列 */}
                  <div className="mt-6 space-y-2">
                      {progress >= 15 && <p className="text-[11px] text-gray-400">&gt; Initialize Pipeline: HybridSearch()</p>}
                      {progress >= 30 && <p className="text-[11px] text-[#86BC25]">&gt; OpenCLIP: Extracting visual embeddings... [SUCCESS]</p>}
                      {progress >= 60 && <p className="text-[11px] text-[#86BC25]">&gt; BGE-M3: Generating semantic vectors... [SUCCESS]</p>}
                      {progress >= 75 && <p className="text-[11px] text-[#86BC25]">&gt; BM25: Keyword anchoring [BAT-80C-Pro]... [SUCCESS]</p>}
                      {progress >= 85 && (
                          <div className="p-2 bg-[#86BC25]/10 border border-[#86BC25]/30 rounded text-[10px] text-[#86BC25]">
                              <p className="font-bold mb-1">// Reciprocal Rank Fusion (RRF) Output:</p>
                              <p>+ Doc_492 (Score: 0.94) - 高温衰减测试报告</p>
                              <p>+ Doc_128 (Score: 0.88) - 隔膜失效分析记录</p>
                          </div>
                      )}
                      {progress >= 100 && <p className="text-[11px] text-blue-400 mt-2 animate-pulse">&gt; Route to Layer 2: GraphRAG Extraction...</p>}
                  </div>
               </div>
             ) : (
               <div className="flex-1 flex flex-col items-center justify-center text-gray-700 text-sm">
                 <Cpu className="w-12 h-12 mb-4 opacity-20" />
                 <p>等待终端数据输入...</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataInputScreen;