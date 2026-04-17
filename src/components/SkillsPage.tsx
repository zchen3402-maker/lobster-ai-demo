import React, { useState } from 'react';

type TabType = 'all' | 'installed' | 'enabled';
type CategoryType = 'all' | 'amber' | 'data' | 'text' | 'image' | 'code' | 'notify' | 'file' | 'analysis';
type AmberSubTab = 'all' | 'merchant' | 'consumer';

interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  iconBg: string;
  category: CategoryType;
  isAmber: boolean;
  amberType?: 'merchant' | 'consumer';
  consumerSkillType?: 'universal' | 'single-store';
  price: 'free' | 'paid' | 'trial';
  priceLabel: string;
  installs: number;
  installed: boolean;
  tag?: string;
}

const SKILLS: Skill[] = [
  {
    id: 'amber-diagnosis',
    name: '金掌柜·经营诊断',
    description: '基于收钱吧+支付宝跨平台数据，每日自动生成经营诊断报告，包含营收分析、客流预测、异常预警、竞品对比，替代传统代运营。',
    icon: '📊',
    iconBg: 'bg-gradient-to-br from-orange-400 to-red-500',
    category: 'amber',
    isAmber: true,
    amberType: 'merchant',
    price: 'trial',
    priceLabel: '限时免费',
    installs: 12840,
    installed: true,
    tag: '对内·金掌柜'
  },
  {
    id: 'amber-marketing',
    name: '金掌柜·营销专家',
    description: '智能配券工作流：商户说一句话，AI自动分析数据、生成营销方案、一键发布至支付宝神券/NFC/收钱吧，并实时追踪ROI效果。',
    icon: '🎯',
    iconBg: 'bg-gradient-to-br from-purple-500 to-indigo-600',
    category: 'amber',
    isAmber: true,
    amberType: 'merchant',
    price: 'paid',
    priceLabel: '¥199/月',
    installs: 8920,
    installed: true,
    tag: '对内·金掌柜'
  },
  {
    id: 'amber-service',
    name: '金掌柜·服务管家',
    description: '自动回复差评、管理客户预约、处理投诉工单，支持多平台评价聚合，AI生成个性化回复话术，提升店铺口碑评分。',
    icon: '🛎️',
    iconBg: 'bg-gradient-to-br from-green-400 to-teal-500',
    category: 'amber',
    isAmber: true,
    amberType: 'merchant',
    price: 'paid',
    priceLabel: '¥99/月',
    installs: 6540,
    installed: false,
    tag: '对内·金掌柜'
  },
  {
    id: 'amber-flow',
    name: '金掌柜·客流分析',
    description: '实时客流看板+备餐量预测，结合NFC碰卡与支付宝支付数据，精准预测高峰时段，智能推荐备货量，降低备餐浪费。',
    icon: '👥',
    iconBg: 'bg-gradient-to-br from-blue-400 to-cyan-500',
    category: 'amber',
    isAmber: true,
    amberType: 'merchant',
    price: 'trial',
    priceLabel: '限时免费',
    installs: 5230,
    installed: false,
    tag: '对内·金掌柜'
  },
  {
    id: 'amber-menu-opt',
    name: '金掌柜·菜单优化',
    description: '爆品分析、滞销预警、套餐组合建议。AI基于SKU级销售数据，自动识别高毛利爆品，推荐最优套餐组合，提升客单价。',
    icon: '🍽️',
    iconBg: 'bg-gradient-to-br from-yellow-400 to-orange-500',
    category: 'amber',
    isAmber: true,
    amberType: 'merchant',
    price: 'paid',
    priceLabel: '¥99/月',
    installs: 4180,
    installed: false,
    tag: '对内·金掌柜'
  },
  {
    id: 'amber-persona',
    name: '龙虾人格定制',
    description: '为你的店铺打造专属AI形象：自定义名字、语气、菜品知识库、服务流程。让你的龙虾助手成为真正的"店铺合伙人"。',
    icon: '🦞',
    iconBg: 'bg-gradient-to-br from-red-400 to-orange-500',
    category: 'amber',
    isAmber: true,
    amberType: 'merchant',
    price: 'paid',
    priceLabel: '¥2000起',
    installs: 3210,
    installed: false,
    tag: '对内·金掌柜'
  },
  {
    id: 'consumer-queue-universal',
    name: '智能排队取号（通用版）',
    description: '消费者在支付宝/微信扫码即可远程取号、实时查看排队进度、到号推送提醒，支持预点单锁定菜品，到店即上菜。适配任意接入商户。',
    icon: '🎫',
    iconBg: 'bg-gradient-to-br from-pink-500 to-rose-600',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'universal',
    price: 'free',
    priceLabel: '免费',
    installs: 38640,
    installed: false,
    tag: '对外·通用Skill'
  },
  {
    id: 'consumer-coupon-universal',
    name: '商圈优惠券聚合（通用版）',
    description: '消费者一站式领取周边商户优惠券，AI根据消费记录和位置智能推荐最优惠组合，支持神券核销、到店扫码，自动提醒到期。',
    icon: '🎟️',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'universal',
    price: 'free',
    priceLabel: '免费',
    installs: 29180,
    installed: false,
    tag: '对外·通用Skill'
  },
  {
    id: 'consumer-sanlitun-lobster',
    name: '三里屯麻辣小龙虾·小龙',
    description: '菜单查询与推荐、远程排队取号、预点单、优惠券领取、店铺信息查询（地址/营业时间/Wi-Fi/停车）一站式服务，到店即享。',
    icon: '🦞',
    iconBg: 'bg-gradient-to-br from-orange-400 to-red-500',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'single-store',
    price: 'free',
    priceLabel: '免费',
    installs: 22180,
    installed: true,
    tag: '对外·单店Skill'
  },
  {
    id: 'consumer-longde-noodle',
    name: '龙德广场湖南米粉·粉叔',
    description: '唆粉点单、排队叫号、今日码子查询、会员积分兑换、外卖自取预约，粉叔AI全程陪伴，让每碗粉都恰到好处。',
    icon: '🍜',
    iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'single-store',
    price: 'free',
    priceLabel: '免费',
    installs: 15430,
    installed: false,
    tag: '对外·单店Skill'
  },
  {
    id: 'consumer-uplus-coffee',
    name: 'U+咖啡·U妹',
    description: '咖啡定制点单（温度/甜度/奶量）、会员储值、今日特调推荐、预约取餐免排队、积分兑换，文艺清新的U妹为你服务。',
    icon: '☕',
    iconBg: 'bg-gradient-to-br from-blue-400 to-indigo-500',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'single-store',
    price: 'free',
    priceLabel: '免费',
    installs: 11870,
    installed: false,
    tag: '对外·单店Skill'
  },
  {
    id: 'consumer-jinguiyuan-dumpling',
    name: '金谷园饺子馆·掌柜',
    description: '饺子品类查询、堂食排队取号、外卖预点单、节日礼盒预订、会员卡充值，老字号新体验，掌柜AI让每次用餐都宾至如归。',
    icon: '🥟',
    iconBg: 'bg-gradient-to-br from-red-400 to-rose-500',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'single-store',
    price: 'free',
    priceLabel: '免费',
    installs: 9340,
    installed: false,
    tag: '对外·单店Skill'
  },
  {
    id: 'consumer-laomao-bbq',
    name: '老冒烤串·串串',
    description: '烤串菜单查询与推荐、远程叫号排队、预点单锁座、会员积分兑换、外卖自取预约，串串AI让你每次撸串都不踩雷。',
    icon: '🍢',
    iconBg: 'bg-gradient-to-br from-orange-500 to-yellow-500',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'single-store',
    price: 'free',
    priceLabel: '免费',
    installs: 7820,
    installed: false,
    tag: '对外·单店Skill'
  },
  {
    id: 'consumer-xibei-noodle',
    name: '西贝莜面村·莜莜',
    description: '莜面品类介绍、等位取号、儿童餐推荐、家庭套餐预订、会员储值、外卖自取，莜莜AI让家庭聚餐更省心。',
    icon: '🍝',
    iconBg: 'bg-gradient-to-br from-yellow-500 to-amber-600',
    category: 'amber',
    isAmber: true,
    amberType: 'consumer',
    consumerSkillType: 'single-store',
    price: 'free',
    priceLabel: '免费',
    installs: 6150,
    installed: false,
    tag: '对外·单店Skill'
  },
  {
    id: 'self-improving',
    name: 'self-improving-agent',
    description: '记录经验、错误和修正内容，以实现持续改进。使用时机：（1）命令或操作意外失败，（2）用户纠正 Claude 时……',
    icon: '⬆️',
    iconBg: 'bg-gradient-to-br from-violet-400 to-purple-600',
    category: 'data',
    isAmber: false,
    price: 'free',
    priceLabel: '免费',
    installs: 255172,
    installed: true
  },
  {
    id: 'alipay-pay',
    name: '支付宝支付集成skill',
    description: '支付宝开放平台支付产品接入最佳实践。涵盖当面付（付款码/订单码）、App支付、JSAPI小程序支付、手机网站支付、电脑网站支付、预授权支付……',
    icon: '支',
    iconBg: 'bg-blue-500',
    category: 'code',
    isAmber: false,
    price: 'free',
    priceLabel: '免费',
    installs: 178292,
    installed: false,
    tag: 'CODE_TOOLS'
  },
  {
    id: 'ontology',
    name: 'ontology',
    description: '用于结构化智能体记忆和可组合技能���类型化知识图谱。在创建/查询实体（人物、项目、任务、事件、文档）、链接……时使用。',
    icon: '🦞',
    iconBg: 'bg-gradient-to-br from-orange-400 to-red-500',
    category: 'data',
    isAmber: false,
    price: 'free',
    priceLabel: '免费',
    installs: 116956,
    installed: false
  },
  {
    id: 'amap',
    name: '高德地图综合服务Skill',
    description: '提供地理编码、路线规划、周边搜索、商圈分析等能力，帮助商户了解周边竞争环境和客流来源。',
    icon: '📍',
    iconBg: 'bg-gradient-to-br from-green-400 to-emerald-600',
    category: 'analysis',
    isAmber: false,
    price: 'free',
    priceLabel: '免费',
    installs: 89234,
    installed: false,
    tag: 'CONTENT_SEARCH'
  }
];

const CATEGORIES = [
  { key: 'all', label: '全部' },
  { key: 'amber', label: '琥珀技能' },
  { key: 'data', label: '数据处理' },
  { key: 'text', label: '文本生成' },
  { key: 'image', label: '图像处理' },
  { key: 'code', label: '代码工具' },
  { key: 'notify', label: '通知提醒' },
  { key: 'file', label: '文件处理' },
  { key: 'analysis', label: '计算分析' },
];

export default function SkillsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [amberSubTab, setAmberSubTab] = useState<AmberSubTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [installedSkills, setInstalledSkills] = useState<Set<string>>(
    new Set(SKILLS.filter(s => s.installed).map(s => s.id))
  );

  const amberMerchantCount = SKILLS.filter(s => s.amberType === 'merchant').length;
  const amberConsumerCount = SKILLS.filter(s => s.amberType === 'consumer').length;
  const amberTotalCount = SKILLS.filter(s => s.isAmber).length;

  const filteredSkills = SKILLS.filter((skill) => {
    const matchesTab = activeTab === 'all'
      || ((activeTab === 'installed' || activeTab === 'enabled') && installedSkills.has(skill.id));
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const matchesAmberSub = activeCategory !== 'amber' || amberSubTab === 'all'
      || skill.amberType === amberSubTab;
    const matchesSearch = !searchQuery
      || skill.name.toLowerCase().includes(searchQuery.toLowerCase())
      || skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCategory && matchesAmberSub && matchesSearch;
  });

  const toggleInstall = (skillId: string) => {
    setInstalledSkills(prev => {
      const next = new Set(prev);
      if (next.has(skillId)) {
        next.delete(skillId);
      } else {
        next.add(skillId);
      }
      return next;
    });
  };

  const installedCount = installedSkills.size;

  const getTagBadgeStyle = (skill: Skill) => {
    if (!skill.tag) return 'bg-gray-100 text-gray-600';
    if (skill.tag === '对外·单店Skill') return 'bg-rose-100 text-rose-700';
    if (skill.tag === '对外·通用Skill') return 'bg-pink-100 text-pink-700';
    if (skill.tag === '对内·金掌柜') return 'bg-orange-100 text-orange-700';
    if (skill.tag === 'CODE_TOOLS') return 'bg-blue-100 text-blue-700';
    if (skill.tag === 'CONTENT_SEARCH') return 'bg-green-100 text-green-700';
    return 'bg-gray-100 text-gray-600';
  };

  const getInstallButtonStyle = (skill: Skill) => {
    if (skill.consumerSkillType === 'single-store') {
      return 'bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:opacity-90';
    }
    if (skill.amberType === 'consumer') {
      return 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:opacity-90';
    }
    if (skill.isAmber) {
      return 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:opacity-90';
    }
    return 'bg-gray-900 text-white hover:bg-gray-700';
  };

  const getCardBorderStyle = (skill: Skill) => {
    if (skill.consumerSkillType === 'single-store') {
      return 'border-rose-100 bg-gradient-to-r from-rose-50/40 to-white';
    }
    if (skill.amberType === 'consumer') {
      return 'border-pink-100 bg-gradient-to-r from-pink-50/40 to-white';
    }
    if (skill.isAmber) {
      return 'border-orange-100 bg-gradient-to-r from-orange-50/40 to-white';
    }
    return 'border-gray-100 bg-white';
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-8 pt-8 pb-0 flex-shrink-0">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">技能</h1>
            <p className="text-sm text-gray-500 mt-1">探索丰富的技能，一键安装提升智能体能力</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-700 transition-colors">
            <i className="fa-solid fa-plus text-xs"></i>
            安装本地技能
          </button>
        </div>

        <div className="flex items-center gap-4 mt-6 border-b border-gray-100">
          {[
            { key: 'all', label: '全部' },
            { key: 'installed', label: `已安装 (${installedCount})` },
            { key: 'enabled', label: `已启用 (${installedCount})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as TabType)}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === tab.key
                  ? 'text-gray-900 border-gray-900'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}

          <div className="ml-auto mb-3">
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
              <i className="fa-solid fa-magnifying-glass text-gray-400 text-xs"></i>
              <input
                type="text"
                placeholder="搜索技能"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-40"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 py-3 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => { setActiveCategory(cat.key as CategoryType); setAmberSubTab('all'); }}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.key
                  ? cat.key === 'amber'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                    : 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.key === 'amber' && <i className="fa-solid fa-gem mr-1 text-xs"></i>}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-4">
        {activeCategory === 'amber' && (
          <>
            <div className="mb-4 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-2xl flex-shrink-0">
                💎
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-orange-800">琥珀·金掌柜技能矩阵</div>
                <div className="text-xs text-orange-600 mt-0.5">
                  对内赋能商户经营决策，对外服务消费者体验升级
                </div>
              </div>
              <div className="text-xs text-orange-600 bg-orange-100 px-3 py-1.5 rounded-full font-medium flex-shrink-0">
                官方认证服务商
              </div>
            </div>

            <div className="flex gap-2 mb-4">
              {[
                { key: 'all', label: '全部', count: amberTotalCount },
                { key: 'merchant', label: '对内·金掌柜', count: amberMerchantCount },
                { key: 'consumer', label: '对外·商家Skill', count: amberConsumerCount },
              ].map((sub) => (
                <button
                  key={sub.key}
                  onClick={() => setAmberSubTab(sub.key as AmberSubTab)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition-all border ${
                    amberSubTab === sub.key
                      ? sub.key === 'consumer'
                        ? 'bg-pink-500 text-white border-pink-500'
                        : sub.key === 'merchant'
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-gray-800 text-white border-gray-800'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {sub.key === 'merchant' && <i className="fa-solid fa-store text-xs"></i>}
                  {sub.key === 'consumer' && <i className="fa-solid fa-users text-xs"></i>}
                  {sub.label}
                  <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                    amberSubTab === sub.key ? 'bg-white/20' : 'bg-gray-100'
                  }`}>{sub.count}</span>
                </button>
              ))}
            </div>

            {amberSubTab === 'consumer' && (
              <div className="mb-4 flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-50 border border-pink-100 rounded-full text-xs text-pink-700">
                  <i className="fa-solid fa-circle-info text-pink-400 text-xs"></i>
                  消费者在龙虾中安装后可直接与商家AI对话
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-50 border border-pink-100 rounded-full text-xs text-pink-700">
                  <i className="fa-solid fa-globe text-xs"></i>
                  通用Skill：跨商户，安装一次全场景适用
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 border border-rose-100 rounded-full text-xs text-rose-700">
                  <i className="fa-solid fa-store text-xs"></i>
                  单店Skill：一店一Skill，汇聚全部消费者服务
                </div>
              </div>
            )}
          </>
        )}

        <div className="space-y-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className={`skill-card flex items-start gap-4 p-4 rounded-2xl border ${getCardBorderStyle(skill)}`}
            >
              <div className={`w-12 h-12 rounded-xl ${skill.iconBg} flex items-center justify-center text-xl flex-shrink-0`}>
                {skill.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-sm font-semibold text-gray-900">{skill.name}</span>
                  {skill.isAmber && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      skill.amberType === 'consumer' ? 'bg-pink-100 text-pink-700' : 'badge-amber text-white'
                    }`}>
                      {skill.amberType === 'consumer' ? '消费者Skill' : '琥珀技能'}
                    </span>
                  )}
                  {skill.tag && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getTagBadgeStyle(skill)}`}>
                      {skill.tag}
                    </span>
                  )}
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    skill.price === 'trial' ? 'badge-free' :
                    skill.price === 'paid' ? 'badge-paid' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {skill.priceLabel}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{skill.description}</p>
                <div className="text-xs text-gray-400 mt-1.5">
                  <i className="fa-solid fa-download mr-1"></i>
                  引用量：{skill.installs.toLocaleString()}
                </div>
              </div>

              <div className="flex-shrink-0">
                {installedSkills.has(skill.id) ? (
                  <button
                    onClick={() => toggleInstall(skill.id)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-600 text-xs font-medium rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <i className="fa-solid fa-check text-xs"></i>
                    已安装
                  </button>
                ) : (
                  <button
                    onClick={() => toggleInstall(skill.id)}
                    className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-xl transition-colors ${getInstallButtonStyle(skill)}`}
                  >
                    <i className="fa-solid fa-download text-xs"></i>
                    {skill.price === 'paid' ? '订阅' : '安装'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
