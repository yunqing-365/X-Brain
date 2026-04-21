// src/App.jsx
import React, { useState } from 'react';
import DataInputScreen from './DataInputScreen';
import OracleValuationScreen from './OracleValuationScreen';
import DiagnosisTicketScreen from './DiagnosisTicketScreen'; // 修改这里

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [assetData, setAssetData] = useState(""); 
  const [assetCategory, setAssetCategory] = useState("image");
  const [deviceModel, setDeviceModel] = useState("");

  const handleRestart = () => {
    setCurrentStep(1);
    setAssetData(""); 
    setDeviceModel("");
  };

  return (
    <div className="min-h-screen bg-black text-slate-200">
      {currentStep === 1 && (
        <DataInputScreen onComplete={(data, category, model) => {
          setAssetData(data); 
          setAssetCategory(category);
          setDeviceModel(model);
          setCurrentStep(2);
        }} />
      )}
      
      {currentStep === 2 && (
        <OracleValuationScreen 
          assetData={assetData} 
          assetCategory={assetCategory}
          deviceModel={deviceModel}
          onNext={() => setCurrentStep(3)} 
        />
      )}

      {currentStep === 3 && (
        <DiagnosisTicketScreen onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;