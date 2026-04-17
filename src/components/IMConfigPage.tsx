import React, { useState } from 'react';

interface IMConfigPageProps {
  wechatEnabled: boolean;
  setWechatEnabled: (enabled: boolean) => void;
  onPreviewWechat: () => void;
}

interface IMChannel {
  id: string;
  name: string;
  description: string;
  icon: string;
  iconColor: string;
  enabled: boolean;
}

export default function IMConfigPage({ wechatEnabled, setWechatEnabled, onPreviewWechat }: IMConfigPageProps) {
  const [showWechatModal, setShowWechatModal] = useState(false);
  const [wechatStep, setWechatStep] = useState<'config' | 'scan' | 'done'>('config');
  const [channels, setChannels] = useState<IMChannel[]>([
    {
      id: 'wechat',
      name: '微信',
      description: '在微信联系人中与龙虾AI对话，AI协作和沟通更简单。',
      icon: 'fa-weixin',
      iconColor: 'text-green-500',
      enabled: wechatEnabled
    },
    {
      id: 'wework',
      name: '企业微信',
      description: '在企微群聊或私聊中直接与龙虾AI沟通交互，实现高效协作。',
      icon: 'fa-weixin',
      iconColor: 'text-blue-500',
      enabled: false
    },
    {
      id: 'qq',
      name: 'QQ',
      description: '极简配置流程，快速将龙虾AI接入QQ中，后续可在QQ内与龙虾AI方便对话交互。',
      icon: 'fa-qq',
      iconColor: 'text-blue-400',
      enabled: false
    },
    {
      id: 'feishu',
      name: '飞书',
      description: '将龙虾AI接入飞书机器人，团队成员在飞书群聊或私聊中即可直接对话龙虾AI，无缝衔接办公流程。',
      icon: 'fa-paper-plane',
      iconColor: 'text-blue-600',
      enabled: false
    },
    {
      id: 'dingtalk',
      name: '钉钉',
      description: '将龙虾AI接入钉钉机器人，团队成员可在钉钉群聊或私聊中直接与龙虾AI交互，高效处理工作指令。',
      icon: 'fa-bell',
      iconColor: 'text-blue-500',
      enabled: false
    }
  ]);

  const handleWechatConfig = () => {
    setShowWechatModal(true);
    setWechatStep('config');
  };

  const handleWechatScan = () => {
    setWechatStep('scan');
    setTimeout(() => {
      setWechatStep('done');
      setWechatEnabled(true);
      setChannels(prev => prev.map(c => c.id === 'wechat' ? { ...c, enabled: true } : c));
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-8 pt-8 pb-6 border-b border-gray-100 flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-900">IM配置</h1>
        <p className="text-sm text-gray-500 mt-1">将龙虾AI助手接入你常用的即时通讯工具</p>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="space-y-4">
          {channels.map((channel) => (
            <div
              key={channel.id}
              className={`flex items-center gap-5 p-5 rounded-2xl border transition-all ${
                channel.enabled
                  ? 'border-green-200 bg-green-50/50'
                  : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 ${channel.enabled ? 'bg-green-100' : ''}`}>
                <i className={`fa-brands ${channel.icon} text-2xl ${channel.iconColor}`}></i>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base font-semibold text-gray-900">{channel.name}</span>
                  {channel.enabled ? (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                      <i className="fa-solid fa-circle-check mr-1 text-xs"></i>已启用
                    </span>
                  ) : (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">未启用</span>
                  )}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{channel.description}</p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {channel.enabled && channel.id === 'wechat' && (
                  <button
                    onClick={onPreviewWechat}
                    className="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-xl hover:bg-green-600 transition-colors"
                  >
                    <i className="fa-solid fa-eye mr-1"></i>
                    预览效果
                  </button>
                )}
                <button
                  onClick={channel.id === 'wechat' ? handleWechatConfig : undefined}
                  className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-700 transition-colors"
                >
                  {channel.enabled ? '重新配置' : '配置'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showWechatModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[480px] overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-white">
                <i className="fa-brands fa-weixin text-xl"></i>
                <span className="font-semibold">微信渠道配置</span>
              </div>
              <button onClick={() => setShowWechatModal(false)} className="text-white/80 hover:text-white">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="p-6">
              {wechatStep === 'config' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    {['配置信息', '扫码授权', '完成'].map((step, index) => (
                      <React.Fragment key={step}>
                        <div className={`flex items-center gap-2 ${index === 0 ? 'text-green-600' : 'text-gray-400'}`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${index === 0 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                            {index + 1}
                          </div>
                          <span className="text-xs">{step}</span>
                        </div>
                        {index < 2 && <div className="flex-1 h-px bg-gray-200"></div>}
                      </React.Fragment>
                    ))}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1.5">助手名称</label>
                    <input
                      type="text"
                      defaultValue="三里屯小龙虾·小龙"
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1.5">微信公众号AppID</label>
                    <input
                      type="text"
                      placeholder="wx1234567890abcdef"
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1.5">AppSecret</label>
                    <input
                      type="password"
                      placeholder="请输入AppSecret"
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400"
                    />
                  </div>

                  <div className="bg-green-50 rounded-xl p-3 text-xs text-green-700">
                    <i className="fa-solid fa-circle-info mr-1"></i>
                    配置完成后，商户可通过微信公众号直接与龙虾AI对话，获取经营建议
                  </div>

                  <button
                    onClick={handleWechatScan}
                    className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
                  >
                    下一步：扫码授权
                  </button>
                </div>
              )}

              {wechatStep === 'scan' && (
                <div className="text-center py-6 space-y-4">
                  <div className="flex items-center gap-3 mb-6">
                    {['配置信息', '扫码授权', '完成'].map((step, index) => (
                      <React.Fragment key={step}>
                        <div className={`flex items-center gap-2 ${index <= 1 ? 'text-green-600' : 'text-gray-400'}`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${index <= 1 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                            {index < 1 ? <i className="fa-solid fa-check text-xs"></i> : index + 1}
                          </div>
                          <span className="text-xs">{step}</span>
                        </div>
                        {index < 2 && <div className="flex-1 h-px bg-gray-200"></div>}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="w-40 h-40 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center">
                    <div className="grid grid-cols-7 gap-0.5 p-3">
                      {Array.from({ length: 49 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-sm ${Math.random() > 0.5 ? 'bg-gray-800' : 'bg-white'}`}
                        ></div>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">请用微信扫描二维码完成授权</div>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                    <div className="w-2 h-2 rounded-full bg-green-500 pulse-dot"></div>
                    等待扫码中...
                  </div>
                </div>
              )}

              {wechatStep === 'done' && (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                    <i className="fa-solid fa-circle-check text-green-500 text-3xl"></i>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-900 mb-1">配置成功！</div>
                    <div className="text-sm text-gray-500">微信渠道已接入，商户现在可以通过微信与龙虾AI对话</div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-3 text-xs text-green-700 text-left">
                    <div className="font-semibold mb-1">已开启功能：</div>
                    <div>✅ 微信公众号消息自动回复</div>
                    <div>✅ 经营数据查询（发送"今日数据"）</div>
                    <div>✅ 智能发券（发送"帮我发券"）</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setShowWechatModal(false); onPreviewWechat(); }}
                      className="flex-1 py-2.5 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors text-sm"
                    >
                      预览微信效果
                    </button>
                    <button
                      onClick={() => setShowWechatModal(false)}
                      className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors text-sm"
                    >
                      关闭
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
