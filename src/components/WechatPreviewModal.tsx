import React, { useState, useRef, useEffect } from 'react';

type ViewMode = 'merchant' | 'consumer';

interface WechatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  time: string;
}

const MERCHANT_QUICK_REPLIES = ['今日数据', '帮我发券', '查看趋势', '竞品动态'];
const CONSUMER_QUICK_REPLIES = ['查看菜单', '我要排队', '领优惠券', '店铺信息'];

const MERCHANT_INITIAL: WechatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: '您好老板！我是小龙 🦞\n\n您的AI经营合伙人已上线！\n\n发送以下指令快速操作：\n📊 今日数据\n🎯 帮我发券\n📈 查看趋势\n🔔 异常预警',
    time: '10:30'
  }
];

const CONSUMER_INITIAL: WechatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: '欢迎来到三里屯麻辣小龙虾！🦞\n\n我是小龙，您的专属点餐助手~\n\n今日特供：\n🔥 十三香小龙虾 4斤装 ¥168\n🔥 蒜蓉小龙虾 2斤装 ¥88\n\n有什么可以帮您？',
    time: '18:20'
  }
];

interface WechatPreviewModalProps {
  onClose: () => void;
}

export default function WechatPreviewModal({ onClose }: WechatPreviewModalProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('merchant');
  const [merchantMessages, setMerchantMessages] = useState<WechatMessage[]>(MERCHANT_INITIAL);
  const [consumerMessages, setConsumerMessages] = useState<WechatMessage[]>(CONSUMER_INITIAL);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = viewMode === 'merchant' ? merchantMessages : consumerMessages;
  const setMessages = viewMode === 'merchant' ? setMerchantMessages : setConsumerMessages;
  const quickReplies = viewMode === 'merchant' ? MERCHANT_QUICK_REPLIES : CONSUMER_QUICK_REPLIES;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const generateMerchantResponse = (userMsg: string): string => {
    const lower = userMsg.toLowerCase();
    if (lower.includes('今日') || lower.includes('数据')) {
      return '📊 今日经营快报（截至当前）\n\n💰 营收：¥15,680 ↑12%\n👥 客流：286人 ↑8%\n🛒 客单价：¥54.8\n🎯 会员占比：41%\n\n⚠️ 提醒：退单率偏高（3.2%），建议增加传菜员\n\n回复「详细报告」查看完整分析';
    }
    if (lower.includes('发券') || lower.includes('活动')) {
      return '🎯 智能配券建议\n\n根据数据分析，下午14-17点客流下降28%\n\n推荐方案：\n📌 下午茶特惠套餐\n💰 ¥38（原价¥52）\n⏰ 14:00-17:00限时\n📈 预计净增毛利¥1,890\n\n回复「确认发布」一键上线活动';
    }
    if (lower.includes('确认发布') || lower.includes('发布')) {
      return '✅ 活动已成功发布！\n\n已同步至：\n• 支付宝神券 ✓\n• NFC碰卡触达 ✓\n• 收钱吧收银台 ✓\n\n预计营收增量：+¥2,014\n\n我会实时监控活动效果，有异常会第一时间通知您 🦞';
    }
    if (lower.includes('趋势')) {
      return '📈 近7日营收趋势\n\n周一 ¥12,400\n周二 ¥13,800\n周三 ¥11,200 ↓\n周四 ¥14,600\n周五 ¥16,800 🔥\n周六 ¥18,200 🔥\n今日 ¥15,680\n\n本周累计：¥102,680\n环比上周：↑8.3%';
    }
    if (lower.includes('竞品')) {
      return '🔍 周边竞品动态\n\n🔥 簋街龙虾王\n今日推"买一送一"，客流预计+30%\n\n🔥 海底捞（500m）\n新增下午茶套餐¥68/位\n\n💡 应对建议：\n推"双人套餐+饮料免费"\n\n回复「帮我发券」立即创建应对活动';
    }
    return '收到！我是您的AI经营合伙人小龙 🦞\n\n您可以问我：\n• 今日数据怎么样？\n• 帮我设计一个活动\n• 最近竞品有什么动态？';
  };

  const generateConsumerResponse = (userMsg: string): string => {
    const lower = userMsg.toLowerCase();
    if (lower.includes('菜单') || lower.includes('查看')) {
      return '🍽️ 今日菜单推荐\n\n🔥 招牌爆款\n• 十三香小龙虾 2斤 ¥88 / 4斤 ¥168\n• 蒜蓉小龙虾 2斤 ¥88\n• 麻辣小龙虾 2斤 ¥85\n\n🥗 凉菜小食\n• 皮蛋豆腐 ¥18\n• 拍黄瓜 ¥12\n• 毛豆 ¥10\n\n🍺 饮品\n• 扎啤 ¥25/扎\n• 冰镇可乐 ¥8\n\n需要我帮您推荐套餐组合吗？';
    }
    if (lower.includes('排队') || lower.includes('取号') || lower.includes('我要')) {
      return '🎫 排队取号\n\n当前状态：\n• 等待桌数：8桌\n• 预计等待：约35分钟\n• 您的号码：A-23\n\n✅ 已为您取号成功！\n\n温馨提示：\n• 到号前10分钟会推送提醒\n• 可提前预点单，到店即上菜\n\n要现在预点单吗？回复「预点单」';
    }
    if (lower.includes('预点单')) {
      return '📝 预点单\n\n请告诉我您想点什么，或者我来帮您推荐：\n\n🔥 今日最受欢迎套餐：\n双人套餐A ¥168\n• 十三香小龙虾2斤\n• 凉菜2份\n• 扎啤1扎\n\n双人套餐B ¥138\n• 蒜蓉小龙虾2斤\n• 凉菜2份\n• 饮料2瓶\n\n回复「套餐A」或「套餐B」确认';
    }
    if (lower.includes('套餐a') || lower.includes('套餐A')) {
      return '✅ 已预点：双人套餐A ¥168\n\n• 十三香小龙虾2斤 ✓\n• 凉菜2份 ✓\n• 扎啤1扎 ✓\n\n到号入座后厨房立即开始备餐，约15分钟上菜！\n\n🎟️ 温馨提示：您有1张9折优惠券可使用，到店出示给服务员即可~';
    }
    if (lower.includes('优惠') || lower.includes('券') || lower.includes('领')) {
      return '🎟️ 专属优惠券\n\n为您找到以下优惠：\n\n🔴 新客专享\n满100减20元\n有效期：今日\n[立即领取]\n\n🟡 会员专属\n9折优惠券\n有效期：本周\n[立即领取]\n\n🟢 下午茶特惠\n14:00-17:00 套餐8折\n有效期：今日\n[立即领取]\n\n回复「领取」+券名即可领取';
    }
    if (lower.includes('领取')) {
      return '✅ 优惠券领取成功！\n\n已存入您的支付宝卡包：\n🎟️ 满100减20元券\n\n使用方式：\n• 到店消费时出示给服务员\n• 或支付宝扫码结账时自动抵扣\n\n祝您用餐愉快！🦞';
    }
    if (lower.includes('信息') || lower.includes('地址') || lower.includes('店铺')) {
      return '📍 三里屯麻辣小龙虾\n\n📌 地址：北京市朝阳区三里屯路19号\n（三里屯太古里北区旁）\n\n⏰ 营业时间：\n周一至周五 17:00-23:30\n周六日 11:30-23:30\n\n📞 电话：010-8888-8888\n\n🅿️ 停车：地下停车场，消费满200免2小时\n\n📶 Wi-Fi：SanlitunLobster\n密码：lobster2026\n\n需要导航吗？回复「导航」';
    }
    return '您好！我是小龙 🦞\n\n我可以帮您：\n• 查看今日菜单\n• 排队取号\n• 领取优惠券\n• 查询店铺信息\n\n请问有什么需要？';
  };

  const handleSend = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    const userMessage: WechatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      time: getCurrentTime()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const responseContent = viewMode === 'merchant'
        ? generateMerchantResponse(messageText)
        : generateConsumerResponse(messageText);

      const aiMessage: WechatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        time: getCurrentTime()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const userAvatar = viewMode === 'merchant'
    ? { text: '玄', gradient: 'from-indigo-400 to-purple-500' }
    : { text: '客', gradient: 'from-green-400 to-teal-500' };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col" style={{ width: '375px', height: '700px' }}>
        <div className="bg-gray-100 px-4 py-3 flex items-center gap-3 flex-shrink-0">
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <div className="flex-1 text-center">
            <div className="text-sm font-semibold text-gray-800">三里屯小龙虾·小龙</div>
          </div>
          <button className="text-gray-500">
            <i className="fa-solid fa-ellipsis"></i>
          </button>
        </div>

        <div className="bg-gray-100 px-3 py-2 flex-shrink-0">
          <div className="flex rounded-xl overflow-hidden border border-gray-200 bg-white">
            <button
              onClick={() => setViewMode('merchant')}
              className={`flex-1 py-1.5 text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                viewMode === 'merchant'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className="fa-solid fa-store text-xs"></i>
              商家视角
            </button>
            <button
              onClick={() => setViewMode('consumer')}
              className={`flex-1 py-1.5 text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                viewMode === 'consumer'
                  ? 'bg-pink-500 text-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className="fa-solid fa-user text-xs"></i>
              消费者视角
            </button>
          </div>
          {viewMode === 'consumer' && (
            <div className="mt-1.5 text-center text-xs text-pink-600">
              <i className="fa-solid fa-circle-info mr-1"></i>
              消费者安装「商家Skill」后的对话体验
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-100 px-3 py-3 space-y-3">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-2 slide-in ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
              {message.role === 'assistant' && (
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-sm flex-shrink-0 mt-1">
                  🦞
                </div>
              )}
              {message.role === 'user' && (
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${userAvatar.gradient} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1`}>
                  {userAvatar.text}
                </div>
              )}
              <div className={`flex flex-col gap-1 ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-xs px-3 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                    message.role === 'user'
                      ? viewMode === 'consumer'
                        ? 'bg-pink-500 text-white rounded-tr-sm'
                        : 'bg-green-500 text-white rounded-tr-sm'
                      : 'bg-white text-gray-700 rounded-tl-sm shadow-sm'
                  }`}
                >
                  {message.content}
                </div>
                <span className="text-xs text-gray-400">{message.time}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 slide-in">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-sm flex-shrink-0">
                🦞
              </div>
              <div className="bg-white rounded-2xl rounded-tl-sm px-3 py-3 shadow-sm flex items-center gap-1">
                <div className="typing-dot w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                <div className="typing-dot w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                <div className="typing-dot w-1.5 h-1.5 rounded-full bg-gray-400"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="bg-gray-100 px-3 py-2 flex-shrink-0">
          <div className="flex gap-2 mb-2 overflow-x-auto pb-1">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                onClick={() => handleSend(reply)}
                className={`flex-shrink-0 px-3 py-1 bg-white text-xs rounded-full border transition-colors ${
                  viewMode === 'consumer'
                    ? 'text-gray-600 border-gray-200 hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200'
                    : 'text-gray-600 border-gray-200 hover:bg-green-50 hover:text-green-600 hover:border-green-200'
                }`}
              >
                {reply}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-white rounded-2xl px-3 py-2 border border-gray-200">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={viewMode === 'merchant' ? '发送经营指令...' : '发送消息...'}
              className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
            />
            <button
              onClick={() => handleSend()}
              className={`w-7 h-7 rounded-full text-white flex items-center justify-center transition-colors ${
                viewMode === 'consumer'
                  ? 'bg-pink-500 hover:bg-pink-600'
                  : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              <i className="fa-solid fa-arrow-up text-xs"></i>
            </button>
          </div>
        </div>
      </div>

      <div className="ml-4 text-white text-sm max-w-xs">
        <div className="bg-white/10 backdrop-blur rounded-2xl p-4 space-y-3">
          <div className="font-semibold text-sm">
            {viewMode === 'merchant' ? '商家视角 · 经营管理' : '消费者视角 · 商家Skill'}
          </div>
          {viewMode === 'merchant' ? (
            <div className="text-xs text-white/80 space-y-1">
              <div>• 商户通过公众号与AI对话</div>
              <div>• 实时经营数据查询</div>
              <div>• 一句话发起营销活动</div>
              <div>• 竞品动态监测</div>
            </div>
          ) : (
            <div className="text-xs text-white/80 space-y-1">
              <div>• 消费者安装商家Skill后使用</div>
              <div>• 查看菜单 / 智能推荐</div>
              <div>• 远程排队取号 + 预点单</div>
              <div>• 领取专属优惠券</div>
              <div>• 查询店铺信息</div>
            </div>
          )}
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => setViewMode(viewMode === 'merchant' ? 'consumer' : 'merchant')}
              className="flex-1 py-1.5 bg-white/20 hover:bg-white/30 rounded-xl text-xs transition-colors"
            >
              切换视角
            </button>
            <button onClick={onClose} className="flex-1 py-1.5 bg-white/20 hover:bg-white/30 rounded-xl text-xs transition-colors">
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
