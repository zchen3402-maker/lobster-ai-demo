import React, { useState } from 'react';

export default function DiagnosisCard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'channel' | 'suggestion'>('overview');

  return (
    <div className="data-card w-full max-w-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <i className="fa-solid fa-chart-line text-sm"></i>
          <span className="text-sm font-semibold">经营诊断日报</span>
          <span className="text-xs opacity-80">2026/4/17</span>
        </div>
        <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">金掌柜·经营诊断</span>
      </div>

      <div className="flex border-b border-gray-100">
        {[
          { key: 'overview', label: '核心指标' },
          { key: 'channel', label: '渠道分析' },
          { key: 'suggestion', label: 'AI建议' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
              activeTab === tab.key
                ? 'text-orange-600 border-b-2 border-orange-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-orange-50 rounded-xl p-3">
              <div className="text-xs text-gray-500 mb-1">今日营收</div>
              <div className="text-xl font-bold text-gray-800">¥15,680</div>
              <div className="text-xs text-green-600 mt-1">
                <i className="fa-solid fa-arrow-up text-xs"></i> 12% vs 昨日
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3">
              <div className="text-xs text-gray-500 mb-1">今日客流</div>
              <div className="text-xl font-bold text-gray-800">286人</div>
              <div className="text-xs text-green-600 mt-1">
                <i className="fa-solid fa-arrow-up text-xs"></i> 8% vs 昨日
              </div>
            </div>
            <div className="bg-purple-50 rounded-xl p-3">
              <div className="text-xs text-gray-500 mb-1">客单价</div>
              <div className="text-xl font-bold text-gray-800">¥54.8</div>
              <div className="text-xs text-green-600 mt-1">
                <i className="fa-solid fa-arrow-up text-xs"></i> ¥3.2 vs 昨日
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-3">
              <div className="text-xs text-gray-500 mb-1">会员占比</div>
              <div className="text-xl font-bold text-gray-800">41%</div>
              <div className="text-xs text-green-600 mt-1">
                <i className="fa-solid fa-arrow-up text-xs"></i> 5% vs 昨日
              </div>
            </div>

            <div className="col-span-2 bg-red-50 rounded-xl p-3 border border-red-100">
              <div className="flex items-center gap-2 mb-2">
                <i className="fa-solid fa-triangle-exclamation text-red-500 text-xs"></i>
                <span className="text-xs font-semibold text-red-600">异常预警</span>
              </div>
              <div className="text-xs text-gray-600">退单率 <strong>3.2%</strong>（正常1.5%），原因：午高峰出餐慢</div>
              <div className="text-xs text-red-600 mt-1">建议：增加1名传菜员</div>
            </div>
          </div>
        )}

        {activeTab === 'channel' && (
          <div className="space-y-3">
            <div className="text-xs text-gray-500 mb-2">跨平台渠道对比（今日）</div>
            {[
              { name: '美团', revenue: '¥6,200', margin: '62%', color: 'bg-yellow-400', width: '60%' },
              { name: '饿了么', revenue: '¥4,100', margin: '58%', color: 'bg-blue-400', width: '40%' },
              { name: '支付宝 ⭐', revenue: '¥3,800', margin: '72%', color: 'bg-indigo-500', width: '37%', highlight: true },
              { name: '到店现金', revenue: '¥1,580', margin: '80%', color: 'bg-green-400', width: '15%' },
            ].map((channel) => (
              <div key={channel.name} className={`p-3 rounded-xl ${channel.highlight ? 'bg-indigo-50 border border-indigo-100' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-medium ${channel.highlight ? 'text-indigo-700' : 'text-gray-700'}`}>{channel.name}</span>
                  <div className="flex gap-3 text-xs text-gray-500">
                    <span>营收 <strong className="text-gray-800">{channel.revenue}</strong></span>
                    <span>毛利率 <strong className={channel.highlight ? 'text-indigo-600' : 'text-gray-800'}>{channel.margin}</strong></span>
                  </div>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full ${channel.color} rounded-full`} style={{ width: channel.width }}></div>
                </div>
              </div>
            ))}
            <div className="bg-indigo-50 rounded-xl p-3 text-xs text-indigo-700">
              <i className="fa-solid fa-lightbulb mr-1"></i>
              支付宝渠道毛利率最高（72%），建议加大神券投入，预计可提升月GMV ¥2万+
            </div>
          </div>
        )}

        {activeTab === 'suggestion' && (
          <div className="space-y-3">
            <div className="bg-orange-50 rounded-xl p-3 border-l-4 border-orange-400">
              <div className="flex items-center gap-2 mb-1">
                <i className="fa-solid fa-fire text-orange-500 text-xs"></i>
                <span className="text-xs font-semibold text-orange-700">爆品洞察</span>
              </div>
              <div className="text-xs text-gray-600">「十三香小龙虾」7天TOP1，占比45%</div>
              <div className="text-xs text-orange-600 mt-1">✅ 建议：+20%备货，推套餐组合</div>
            </div>

            <div className="bg-blue-50 rounded-xl p-3 border-l-4 border-blue-400">
              <div className="flex items-center gap-2 mb-1">
                <i className="fa-regular fa-clock text-blue-500 text-xs"></i>
                <span className="text-xs font-semibold text-blue-700">高峰预测</span>
              </div>
              <div className="text-xs text-gray-600">晚高峰 18:00-20:30（预计85人/小时）</div>
              <div className="text-xs text-blue-600 mt-1">✅ 建议：17:30前完成备餐</div>
            </div>

            <div className="bg-red-50 rounded-xl p-3 border-l-4 border-red-400">
              <div className="flex items-center gap-2 mb-1">
                <i className="fa-solid fa-triangle-exclamation text-red-500 text-xs"></i>
                <span className="text-xs font-semibold text-red-700">竞品动态</span>
              </div>
              <div className="text-xs text-gray-600">簋街龙虾王推"买一送一"，客流+30%</div>
              <div className="text-xs text-red-600 mt-1">⚔️ 建议：推"双人套餐饮料免费"</div>
            </div>

            <button className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold rounded-xl hover:opacity-90 transition-opacity">
              <i className="fa-solid fa-bolt mr-1"></i>
              一键创建应对活动
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
