import React, { useState } from 'react';

type StepType = 'plan' | 'publish' | 'tracking';

export default function MarketingCard() {
  const [currentStep, setCurrentStep] = useState<StepType>('plan');
  const [published, setPublished] = useState(false);

  const handlePublish = () => {
    setPublished(true);
    setTimeout(() => setCurrentStep('tracking'), 800);
  };

  return (
    <div className="data-card w-full max-w-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <i className="fa-solid fa-bullhorn text-sm"></i>
          <span className="text-sm font-semibold">智能营销方案</span>
        </div>
        <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">金掌柜·营销专家</span>
      </div>

      <div className="flex border-b border-gray-100">
        {[
          { key: 'plan', label: '方案生成', icon: 'fa-file-lines' },
          { key: 'publish', label: '一键发布', icon: 'fa-rocket' },
          { key: 'tracking', label: '效果追踪', icon: 'fa-chart-bar' }
        ].map((step, index) => (
          <button
            key={step.key}
            onClick={() => setCurrentStep(step.key as StepType)}
            className={`flex-1 py-2.5 text-xs font-medium transition-colors flex items-center justify-center gap-1 ${
              currentStep === step.key
                ? 'text-purple-600 border-b-2 border-purple-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <i className={`fa-solid ${step.icon} text-xs`}></i>
            {step.label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {currentStep === 'plan' && (
          <div className="space-y-3">
            <div className="bg-purple-50 rounded-xl p-4">
              <div className="text-xs text-purple-600 font-semibold mb-2">AI诊断结果</div>
              <div className="text-xs text-gray-600">近7天下午14:00-17:00客流下降 <strong>28%</strong>，主要流失至周边奶茶店</div>
            </div>

            <div className="border border-purple-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-800">推荐方案：下午茶特惠套餐</span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">ROI预测 1:18</span>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="text-center bg-gray-50 rounded-lg p-2">
                  <div className="text-xs text-gray-500">优惠价</div>
                  <div className="text-base font-bold text-purple-600">¥38</div>
                  <div className="text-xs text-gray-400 line-through">¥52</div>
                </div>
                <div className="text-center bg-gray-50 rounded-lg p-2">
                  <div className="text-xs text-gray-500">有效时段</div>
                  <div className="text-xs font-bold text-gray-700 mt-1">14:00</div>
                  <div className="text-xs text-gray-400">-17:00</div>
                </div>
                <div className="text-center bg-gray-50 rounded-lg p-2">
                  <div className="text-xs text-gray-500">净增毛利</div>
                  <div className="text-base font-bold text-green-600">¥1,890</div>
                </div>
              </div>

              <div className="text-xs text-gray-500 bg-yellow-50 rounded-lg p-2">
                <i className="fa-solid fa-lightbulb text-yellow-500 mr-1"></i>
                包含：十三香小龙虾半份 + 凉菜1份 + 饮料1杯
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('publish')}
              className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              确认方案，去发布 →
            </button>
          </div>
        )}

        {currentStep === 'publish' && (
          <div className="space-y-3">
            <div className="text-xs text-gray-500 mb-2">选择发布渠道</div>
            {[
              { name: '支付宝神券', icon: 'fa-alipay', color: 'text-blue-500', checked: true },
              { name: 'NFC碰卡触达', icon: 'fa-nfc-symbol', color: 'text-purple-500', checked: true },
              { name: '收钱吧收银台', icon: 'fa-cash-register', color: 'text-green-500', checked: true },
              { name: '美团/饿了么', icon: 'fa-store', color: 'text-orange-500', checked: false },
            ].map((channel) => (
              <div key={channel.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <i className={`fa-brands ${channel.icon} ${channel.color}`}></i>
                  <span className="text-xs text-gray-700">{channel.name}</span>
                </div>
                <div className={`w-4 h-4 rounded flex items-center justify-center ${channel.checked ? 'bg-purple-500' : 'bg-gray-200'}`}>
                  {channel.checked && <i className="fa-solid fa-check text-white text-xs" style={{ fontSize: '8px' }}></i>}
                </div>
              </div>
            ))}

            {!published ? (
              <button
                onClick={handlePublish}
                className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-semibold rounded-xl hover:opacity-90 transition-opacity"
              >
                <i className="fa-solid fa-rocket mr-1"></i>
                一键发布活动
              </button>
            ) : (
              <div className="space-y-2">
                {['已上架支付宝神券', '已推送NFC碰卡', '已关联收钱吧'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-green-600 bg-green-50 rounded-lg px-3 py-2">
                    <i className="fa-solid fa-circle-check"></i>
                    {item}
                  </div>
                ))}
                <div className="text-center text-xs text-purple-600 font-semibold mt-2">
                  预计营收增量 +¥2,014
                </div>
              </div>
            )}
          </div>
        )}

        {currentStep === 'tracking' && (
          <div className="space-y-3">
            <div className="text-xs text-gray-500 mb-1">活动：下午茶特惠套餐 · 实时数据</div>
            <div className="grid grid-cols-5 gap-2">
              {[
                { label: '发放', value: '150张', color: 'bg-blue-50 text-blue-700' },
                { label: '领取', value: '98张', color: 'bg-purple-50 text-purple-700' },
                { label: '核销', value: '47张', color: 'bg-green-50 text-green-700' },
                { label: '核销率', value: '48%', color: 'bg-yellow-50 text-yellow-700' },
                { label: '增量营收', value: '+¥1,786', color: 'bg-orange-50 text-orange-700' },
              ].map((stat) => (
                <div key={stat.label} className={`${stat.color} rounded-xl p-2 text-center`}>
                  <div className="text-xs font-bold">{stat.value}</div>
                  <div className="text-xs opacity-70 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-yellow-50 rounded-xl p-3 text-xs text-yellow-700">
              <i className="fa-solid fa-lightbulb mr-1"></i>
              核销率低于预期（目标60%），建议明日加大NFC触达频次
            </div>

            <div className="h-24 bg-gray-50 rounded-xl flex items-end gap-1 px-3 pb-3 pt-3">
              {[20, 35, 47, 38, 52, 48, 65, 72, 58, 47].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-purple-500 to-indigo-400 rounded-sm opacity-80"
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>
            <div className="text-xs text-center text-gray-400">核销趋势（今日各时段）</div>
          </div>
        )}
      </div>
    </div>
  );
}
