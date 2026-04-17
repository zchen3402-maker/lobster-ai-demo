import React, { useState } from 'react';

export default function ModelConfigPage() {
  const [selectedModel, setSelectedModel] = useState('qwen-max');

  const models = [
    { id: 'qwen-max', name: 'Qwen-Max', description: '通义千问旗舰模型，综合能力最强', badge: '推荐' },
    { id: 'qwen-plus', name: 'Qwen-Plus', description: '性能与速度均衡，适合日常经营分析', badge: '' },
    { id: 'qwen-turbo', name: 'Qwen-Turbo', description: '响应最快，适合简单查询场景', badge: '快速' },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-8 pt-8 pb-6 border-b border-gray-100 flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-900">模型配置</h1>
        <p className="text-sm text-gray-500 mt-1">选择适合你业务场景的AI模型</p>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
        {models.map((model) => (
          <div
            key={model.id}
            onClick={() => setSelectedModel(model.id)}
            className={`p-5 rounded-2xl border cursor-pointer transition-all ${
              selectedModel === model.id
                ? 'border-indigo-300 bg-indigo-50'
                : 'border-gray-100 bg-white hover:border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedModel === model.id ? 'border-indigo-500' : 'border-gray-300'}`}>
                  {selectedModel === model.id && <div className="w-2 h-2 rounded-full bg-indigo-500"></div>}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">{model.name}</span>
                    {model.badge && (
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{model.badge}</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{model.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
