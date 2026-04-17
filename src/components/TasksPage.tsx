import React, { useState } from 'react';

interface ScheduledTask {
  id: string;
  name: string;
  description: string;
  schedule: string;
  status: 'active' | 'paused';
  lastRun: string;
  nextRun: string;
}

const TASKS: ScheduledTask[] = [
  {
    id: '1',
    name: '每日经营日报',
    description: '每天早上9点自动生成昨日经营诊断报告，推送至微信',
    schedule: '每天 09:00',
    status: 'active',
    lastRun: '今天 09:00',
    nextRun: '明天 09:00'
  },
  {
    id: '2',
    name: '晚高峰备货提醒',
    description: '每天17:30提醒备货，并推送当日客流预测',
    schedule: '每天 17:30',
    status: 'active',
    lastRun: '今天 17:30',
    nextRun: '明天 17:30'
  },
  {
    id: '3',
    name: '周度竞品分析',
    description: '每周一早上8点扫描周边竞品动态，生成应对建议',
    schedule: '每周一 08:00',
    status: 'paused',
    lastRun: '4月14日 08:00',
    nextRun: '4月21日 08:00'
  }
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<ScheduledTask[]>(TASKS);

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, status: task.status === 'active' ? 'paused' : 'active' }
        : task
    ));
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-8 pt-8 pb-6 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">定时任务</h1>
            <p className="text-sm text-gray-500 mt-1">自动化经营任务，让AI替你持续工作</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-700 transition-colors">
            <i className="fa-solid fa-plus text-xs"></i>
            新建任务
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className={`p-5 rounded-2xl border transition-all ${task.status === 'active' ? 'border-indigo-100 bg-indigo-50/30' : 'border-gray-100 bg-white'}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-gray-900">{task.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${task.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {task.status === 'active' ? '运行中' : '已暂停'}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-3">{task.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span><i className="fa-regular fa-clock mr-1"></i>{task.schedule}</span>
                  <span>上次：{task.lastRun}</span>
                  <span>下次：{task.nextRun}</span>
                </div>
              </div>
              <button
                onClick={() => toggleTask(task.id)}
                className={`px-4 py-2 text-xs font-medium rounded-xl transition-colors flex-shrink-0 ${
                  task.status === 'active'
                    ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                }`}
              >
                {task.status === 'active' ? '暂停' : '启用'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
