import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ChatPage from './components/ChatPage';
import SkillsPage from './components/SkillsPage';
import TasksPage from './components/TasksPage';
import IMConfigPage from './components/IMConfigPage';
import ModelConfigPage from './components/ModelConfigPage';
import WechatPreviewModal from './components/WechatPreviewModal';

export type AssistantType = 'lobster' | 'openclaw';

export default function App() {
  const [activeAssistant, setActiveAssistant] = useState<AssistantType>('lobster');
  const [showWechatPreview, setShowWechatPreview] = useState(false);
  const [wechatEnabled, setWechatEnabled] = useState(false);

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar
        activeAssistant={activeAssistant}
        setActiveAssistant={setActiveAssistant}
        wechatEnabled={wechatEnabled}
      />
      <div className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<Navigate to="/chat" replace />} />
          <Route
            path="/chat"
            element={
              <ChatPage
                activeAssistant={activeAssistant}
                wechatEnabled={wechatEnabled}
                onOpenWechat={() => setShowWechatPreview(true)}
              />
            }
          />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route
            path="/im-config"
            element={
              <IMConfigPage
                wechatEnabled={wechatEnabled}
                setWechatEnabled={setWechatEnabled}
                onPreviewWechat={() => setShowWechatPreview(true)}
              />
            }
          />
          <Route path="/model-config" element={<ModelConfigPage />} />
        </Routes>
      </div>

      {showWechatPreview && (
        <WechatPreviewModal onClose={() => setShowWechatPreview(false)} />
      )}
    </div>
  );
}
