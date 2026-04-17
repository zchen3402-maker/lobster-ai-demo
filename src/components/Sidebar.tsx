import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AssistantType } from '../App';

interface SidebarProps {
  activeAssistant: AssistantType;
  setActiveAssistant: (type: AssistantType) => void;
  wechatEnabled: boolean;
}

export default function Sidebar({ activeAssistant, setActiveAssistant, wechatEnabled }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="w-64 border-r border-gray-100 flex flex-col bg-white h-full flex-shrink-0">
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2 text-gray-500 text-sm cursor-pointer hover:text-gray-700 transition-colors">
          <i className="fa-solid fa-chevron-left text-xs"></i>
          <span className="font-medium">百宝箱·龙虾AI助手</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        <div>
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-xs text-gray-400 font-medium">助手</span>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <i className="fa-solid fa-plus text-xs"></i>
            </button>
          </div>

          <div
            className={`nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 ${activeAssistant === 'lobster' ? 'active' : ''}`}
            onClick={() => { setActiveAssistant('lobster'); navigate('/chat'); }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-sm flex-shrink-0">
              🦞
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-800 truncate">三里屯小龙虾·小龙</div>
              {wechatEnabled && (
                <div className="flex items-center gap-1 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot"></div>
                  <span className="text-xs text-green-600">微信已接入</span>
                </div>
              )}
            </div>
          </div>

          <div
            className={`nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl ${activeAssistant === 'openclaw' ? 'active' : ''}`}
            onClick={() => { setActiveAssistant('openclaw'); navigate('/chat'); }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white text-sm flex-shrink-0">
              🤖
            </div>
            <span className="text-sm text-gray-700">OpenClaw个人助手</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-xs text-gray-400 font-medium">历史记录</span>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <i className="fa-solid fa-plus text-xs"></i>
            </button>
          </div>
          <div className={`nav-item flex items-center gap-2 px-3 py-2 rounded-xl ${isActive('/chat') ? 'active' : ''}`}
            onClick={() => navigate('/chat')}>
            <i className="fa-regular fa-desktop text-xs text-gray-400"></i>
            <span className="text-sm text-gray-600">今日经营分析</span>
          </div>
          <div className="nav-item flex items-center gap-2 px-3 py-2 rounded-xl"
            onClick={() => navigate('/chat')}>
            <i className="fa-regular fa-desktop text-xs text-gray-400"></i>
            <span className="text-sm text-gray-600">下午茶活动方案</span>
          </div>
        </div>

        <div>
          <div className="px-2 mb-2">
            <span className="text-xs text-gray-400 font-medium">技能</span>
          </div>
          <div
            className={`nav-item flex items-center gap-2 px-3 py-2 rounded-xl ${isActive('/skills') ? 'active' : ''}`}
            onClick={() => navigate('/skills')}
          >
            <i className="fa-solid fa-bolt text-xs text-gray-400"></i>
            <span className="text-sm text-gray-600">技能</span>
          </div>
        </div>

        <div>
          <div className="px-2 mb-2">
            <span className="text-xs text-gray-400 font-medium">任务</span>
          </div>
          <div
            className={`nav-item flex items-center gap-2 px-3 py-2 rounded-xl ${isActive('/tasks') ? 'active' : ''}`}
            onClick={() => navigate('/tasks')}
          >
            <i className="fa-regular fa-clock text-xs text-gray-400"></i>
            <span className="text-sm text-gray-600">定时任务</span>
          </div>
        </div>

        <div>
          <div className="px-2 mb-2">
            <span className="text-xs text-gray-400 font-medium">配置</span>
          </div>
          <div
            className={`nav-item flex items-center gap-2 px-3 py-2 rounded-xl ${isActive('/im-config') ? 'active' : ''}`}
            onClick={() => navigate('/im-config')}
          >
            <i className="fa-solid fa-gear text-xs text-gray-400"></i>
            <span className="text-sm text-gray-600">IM配置</span>
            {wechatEnabled && (
              <span className="ml-auto w-2 h-2 rounded-full bg-green-500"></span>
            )}
          </div>
          <div
            className={`nav-item flex items-center gap-2 px-3 py-2 rounded-xl ${isActive('/model-config') ? 'active' : ''}`}
            onClick={() => navigate('/model-config')}
          >
            <i className="fa-solid fa-link text-xs text-gray-400"></i>
            <span className="text-sm text-gray-600">模型配置</span>
          </div>
        </div>
      </div>

      <div className="px-3 py-3 border-t border-gray-100">
        <div className="flex items-center gap-2 px-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs">
            玄
          </div>
          <span className="text-xs text-gray-500">玄俊的商户后台</span>
        </div>
      </div>
    </div>
  );
}
