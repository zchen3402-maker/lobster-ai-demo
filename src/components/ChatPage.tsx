import React, { useState, useRef, useEffect } from 'react';
import { AssistantType } from '../App';
import DiagnosisCard from './DiagnosisCard';
import MarketingCard from './MarketingCard';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  cardType?: 'diagnosis' | 'marketing' | 'voucher-result';
  timestamp: Date;
}

interface ChatPageProps {
  activeAssistant: AssistantType;
  wechatEnabled: boolean;
  onOpenWechat: () => void;
}

const QUICK_COMMANDS = [
  { label: '今日经营分析', icon: 'fa-chart-line', prompt: '帮我分析一下今天的经营情况' },
  { label: '智能发券', icon: 'fa-ticket', prompt: '下午生意不好，帮我搞个活动' },
  { label: '竞品动态', icon: 'fa-binoculars', prompt: '查看周边竞品最新动态' },
  { label: '客流预测', icon: 'fa-users', prompt: '预测今晚的客流高峰时段' },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: '你好老板！我是小龙，你的AI经营合伙人 🦞\n\n今天 **营收¥15,680**，比昨日↑12%，整体表现不错！\n\n有什么我可以帮你的？',
    timestamp: new Date()
  }
];

export default function ChatPage({ activeAssistant, wechatEnabled, onOpenWechat }: ChatPageProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const assistantName = activeAssistant === 'lobster' ? '三里屯小龙虾·小龙' : 'OpenClaw个人助手';
  const assistantAvatar = activeAssistant === 'lobster' ? '🦞' : '🤖';
  const assistantGradient = activeAssistant === 'lobster'
    ? 'from-orange-400 to-red-500'
    : 'from-pink-400 to-purple-500';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const generateAIResponse = (userMessage: string): { content: string; cardType?: Message['cardType'] } => {
    const lowerMsg = userMessage.toLowerCase();

    if (lowerMsg.includes('分析') || lowerMsg.includes('经营') || lowerMsg.includes('今天')) {
      return {
        content: '好的老板，我来给你出一份今日经营诊断报告 👇',
        cardType: 'diagnosis'
      };
    }

    if (lowerMsg.includes('活动') || lowerMsg.includes('发券') || lowerMsg.includes('下午')) {
      return {
        content: '收到！我分析了近7天数据，下午14:00-17:00客流下降28%，给你生成了一套营销方案 👇',
        cardType: 'marketing'
      };
    }

    if (lowerMsg.includes('竞品')) {
      return {
        content: '已扫描周边500米竞品动态：\n\n🔥 **簋街龙虾王** 今日推"买一送一"活动，客流预计+30%\n🔥 **海底捞** 新增下午茶套餐，¥68/位\n\n**建议应对**：立即推出"双人套餐+饮料免费"，预计可拦截30%流失客流。\n\n要我帮你创建这个活动吗？'
      };
    }

    if (lowerMsg.includes('客流') || lowerMsg.includes('预测')) {
      return {
        content: '根据历史数据预测，今晚客流高峰：\n\n⏰ **18:00-20:30** 预计85人/小时（最高峰）\n⏰ **20:30-22:00** 预计60人/小时\n\n**建议**：\n• 17:30前完成备餐，十三香小龙虾多备20%\n• 安排1名额外传菜员应对高峰\n• 提前预热外卖平台，设置高峰期溢价'
      };
    }

    return {
      content: '好的老板，我明白了！让我帮你处理这个问题...\n\n根据你的店铺数据分析，我建议可以从以下几个方向入手：\n\n1. **优化菜品结构** - 重点推广高毛利单品\n2. **精准营销** - 针对老客户发定向优惠券\n3. **时段运营** - 在低峰期推出特惠套餐\n\n需要我帮你制定具体方案吗？'
    };
  };

  const handleSend = (messageText?: string) => {
    const text = messageText || inputValue.trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(text);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        cardType: response.cardType,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${assistantGradient} flex items-center justify-center text-sm`}>
            {assistantAvatar}
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-800">{assistantName}</div>
            <div className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
              在线
            </div>
          </div>
        </div>
        {wechatEnabled && (
          <button
            onClick={onOpenWechat}
            className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-xs font-medium hover:bg-green-100 transition-colors"
          >
            <i className="fa-brands fa-weixin"></i>
            微信预览
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 slide-in ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {message.role === 'assistant' && (
              <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${assistantGradient} flex items-center justify-center text-sm flex-shrink-0 mt-1`}>
                {assistantAvatar}
              </div>
            )}
            <div className={`max-w-2xl ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
              <div className={`px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                message.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai text-gray-700'
              }`}
                dangerouslySetInnerHTML={{
                  __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')
                }}
              />
              {message.cardType === 'diagnosis' && <DiagnosisCard />}
              {message.cardType === 'marketing' && <MarketingCard />}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 slide-in">
            <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${assistantGradient} flex items-center justify-center text-sm flex-shrink-0`}>
              {assistantAvatar}
            </div>
            <div className="chat-bubble-ai px-4 py-3 flex items-center gap-1">
              <div className="typing-dot w-2 h-2 rounded-full bg-gray-400"></div>
              <div className="typing-dot w-2 h-2 rounded-full bg-gray-400"></div>
              <div className="typing-dot w-2 h-2 rounded-full bg-gray-400"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white border-t border-gray-100 px-6 py-4 flex-shrink-0">
        <div className="flex gap-2 mb-3 flex-wrap">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd.label}
              onClick={() => handleSend(cmd.prompt)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 text-gray-600 rounded-full text-xs font-medium transition-all border border-gray-200 hover:border-indigo-200"
            >
              <i className={`fa-solid ${cmd.icon} text-xs`}></i>
              {cmd.label}
            </button>
          ))}
        </div>

        <div className="flex items-end gap-3 bg-gray-50 rounded-2xl border border-gray-200 px-4 py-3 focus-within:border-indigo-300 focus-within:bg-white transition-all">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="描述你的任务或提问任何问题..."
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 resize-none outline-none min-h-[20px] max-h-32"
            rows={1}
          />
          <div className="flex items-center gap-2 flex-shrink-0">
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <i className="fa-solid fa-arrow-up-from-bracket text-sm"></i>
            </button>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <i className="fa-solid fa-paperclip text-sm"></i>
            </button>
            <span className="text-xs text-gray-400 bg-gray-200 px-2 py-0.5 rounded">Auto</span>
            <button
              onClick={() => handleSend()}
              className="w-8 h-8 rounded-full bg-gray-800 hover:bg-indigo-600 text-white flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-arrow-up text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
