/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Home, 
  ClipboardList, 
  User, 
  MessageCircle, 
  Users, 
  Edit3, 
  Search, 
  ChevronDown, 
  Flame, 
  ChevronLeft, 
  X, 
  MoreHorizontal,
  Bell,
  Lock,
  Headset,
  FileEdit,
  Eye,
  Gift,
  ArrowRightLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Tab = 'home' | 'orders' | 'profile';

interface Article {
  id: string;
  title: string;
  type: 'system' | 'standard';
  date: string;
  views: number;
  orders: number;
  price?: number;
  period?: string;
  contentTitle?: string;
}

// --- Mock Data ---

const ARTICLES: Article[] = [
  {
    id: '1',
    title: '平台公告',
    type: 'system',
    date: '2026-01-30 19:34:44',
    views: 0,
    orders: 0
  },
  {
    id: '2',
    title: '【凌波微步】 三中三 3 组',
    period: '112期',
    type: 'standard',
    date: '2026-04-22 12:36',
    views: 763,
    orders: 34,
    price: 699.0
  },
  {
    id: '3',
    title: '【哪吒闹海】 三中三 2 组',
    period: '112期',
    type: 'standard',
    date: '2026-04-22 12:35',
    views: 812,
    orders: 45,
    price: 800.0
  }
];

// --- Components ---

const BottomNav = ({ activeTab, onTabChange }: { activeTab: Tab, onTabChange: (tab: Tab) => void }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 bg-white border-t border-slate-100 flex items-center justify-around pb-0.5 z-50">
      <button 
        onClick={() => onTabChange('home')}
        className={`flex flex-col items-center gap-0.5 transition-colors ${activeTab === 'home' ? 'text-violet-500' : 'text-slate-400'}`}
      >
        <Home size={20} fill={activeTab === 'home' ? 'currentColor' : 'none'} />
        <span className="text-[10px] font-medium">首页</span>
      </button>
      <button 
        onClick={() => onTabChange('orders')}
        className={`flex flex-col items-center gap-0.5 transition-colors ${activeTab === 'orders' ? 'text-violet-500' : 'text-slate-400'}`}
      >
        <ClipboardList size={20} fill={activeTab === 'orders' ? 'currentColor' : 'none'} />
        <span className="text-[10px] font-medium">订单</span>
      </button>
      <button 
        onClick={() => onTabChange('profile')}
        className={`flex flex-col items-center gap-0.5 transition-colors ${activeTab === 'profile' ? 'text-violet-500' : 'text-slate-400'}`}
      >
        <User size={20} fill={activeTab === 'profile' ? 'currentColor' : 'none'} />
        <span className="text-[10px] font-medium">我的</span>
      </button>
    </div>
  );
};

// --- Page: Home ---

const HomePage = ({ onDetail }: { onDetail: (id: string) => void }) => {
  return (
    <div className="pb-16">
      {/* Header Profile */}
      <div className="relative pt-6 pb-10 px-4 golden-gradient">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full border-2 border-white/50 bg-[#7a1b1b] flex items-center justify-center p-2 shadow-sm overflow-hidden text-white/80 shrink-0">
             <div className="text-xl font-serif">龍</div>
          </div>
          <div className="flex-1">
            <h1 className="text-white text-base font-bold flex items-center gap-2">
              商户S4745112563
            </h1>
          </div>
          <button className="w-9 h-9 rounded-lg bg-[#38c172] flex items-center justify-center text-white shadow-lg shrink-0">
            <ArrowRightLeft size={16} />
          </button>
        </div>
        
        <p className="mt-2 text-white/90 text-[11px] leading-tight">
          大家好，我是平台代理商，微信管理比较严格。免责声明：不承诺100%命中率，连错5期不达标立即下架商品。祝各位马上有财。
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2.5 mt-4">
          <button className="flex items-center justify-center gap-1.5 bg-white/20 backdrop-blur-md rounded-lg py-2 text-white text-[13px] border border-white/10 hover:bg-white/30 transition-colors">
            <Users size={14} /> 公众号
          </button>
          <button className="flex items-center justify-center gap-1.5 bg-white/20 backdrop-blur-md rounded-lg py-2 text-white text-[13px] border border-white/10 hover:bg-white/30 transition-colors">
            <MessageCircle size={14} /> 微信
          </button>
          <button className="flex items-center justify-center gap-1.5 bg-white/20 backdrop-blur-md rounded-lg py-2 text-white text-[13px] border border-white/10 hover:bg-white/30 transition-colors">
            <Edit3 size={14} /> 反馈
          </button>
        </div>
      </div>

      {/* Search and Feed Content */}
      <div className="bg-[#fdf9f0] min-h-[60vh] -mt-5 rounded-t-2xl px-3 pt-4 flex flex-col gap-3.5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="请输入搜索关键词" 
            className="w-full bg-white rounded-xl py-2.5 pl-10 pr-4 text-[13px] shadow-sm outline-none border-none placeholder:text-slate-400"
          />
        </div>

        {/* Section Tabs */}
        <div className="flex items-center justify-around border-b border-slate-100/50">
          <button className="flex items-center gap-1 text-gold-dark font-bold text-[15px] border-b-2 border-gold-dark pb-1.5 px-1">全部文章</button>
          <button className="flex items-center gap-1 text-slate-500 font-medium text-[15px] pb-1.5 px-1">
            <Flame size={16} className="text-orange-500" /> 推荐文章
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between">
          <button className="flex items-center gap-1 text-slate-600 text-[12px] font-medium bg-white px-2.5 py-1 rounded-lg shadow-sm">
            全部文章 <ChevronDown size={12} />
          </button>
          <button className="flex items-center gap-1 text-slate-600 text-[12px] font-medium bg-white px-2.5 py-1 rounded-lg shadow-sm">
            默认排序 <ChevronDown size={12} />
          </button>
        </div>

        {/* Article Cards */}
        <div className="flex flex-col gap-3">
          {ARTICLES.map((article) => (
            <motion.div 
              key={article.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onDetail(article.id)}
              className="bg-white rounded-xl p-3 shadow-sm relative overflow-hidden active:bg-slate-50 transition-colors cursor-pointer"
            >
              {article.type === 'system' && (
                <div className="absolute top-0 left-0 bg-orange-400 text-white text-[9px] px-1.5 py-0.5 rounded-br-lg">系统</div>
              )}
              
              <h3 className="text-slate-800 font-bold text-[16px] mt-0.5 mb-1.5 leading-snug">
                {article.period && <span className="mr-1.5">{article.period}</span>}
                {article.title}
              </h3>
              
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-slate-400 text-[10px] flex items-center gap-1">发布于：{article.date}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 text-[10px] flex items-center gap-1">
                      <Eye size={10} strokeWidth={2.5}/> {article.views}
                    </span>
                    <span className="text-slate-400 text-[10px] flex items-center gap-1">
                      <ClipboardList size={10} strokeWidth={2.5}/> {article.orders}
                    </span>
                  </div>
                </div>
                {article.price && (
                  <div className="text-[#f7b733] font-bold text-lg">¥{article.price.toFixed(1)}</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Page: Orders ---

const OrdersPage = () => {
  return (
    <div className="h-screen flex flex-col bg-[#f4f5f9]">
      <div className="bg-white px-3 py-3 border-b border-slate-100 sticky top-0 z-10">
        <div className="bg-white rounded-lg py-2 px-4 shadow-sm border border-slate-100 flex items-center justify-center">
          <span className="text-violet-600 font-bold text-sm">我的订单</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center -mt-16">
        <div className="w-48 h-48 opacity-60">
           <img src="https://illustrations.popsy.co/gray/box.svg" alt="empty" className="w-full h-full object-contain" />
        </div>
        <p className="text-slate-400 text-xs mt-1">没有数据哦~</p>
      </div>
    </div>
  );
};

// --- Page: Profile ---

const ProfilePage = () => {
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <div className="pb-16 bg-slate-50 min-h-screen">
      <div className="bg-slate-500 h-32 pt-10 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-600/80 backdrop-blur-sm z-0"></div>
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full border-2 border-white/50 overflow-hidden bg-pink-100 shrink-0">
            <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=lianwo" alt="avatar" />
          </div>
          <div className="flex flex-col">
            <h2 className="text-white text-base font-bold">源码站admin49.top</h2>
            <span className="text-white/60 text-[10px]">编号 43689127</span>
          </div>
        </div>
      </div>

      <div className="px-3 -mt-8 relative z-20">
        {/* Balance Card */}
        <div className="bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-400 rounded-xl p-4 shadow-lg shadow-orange-200">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-white/90 text-[12px] font-medium flex items-center gap-2">
                我的余额 <button onClick={() => setBalanceVisible(!balanceVisible)}><Eye size={14} /></button>
              </span>
              <span className="text-white text-2xl font-bold tracking-tight">
                {balanceVisible ? '0.00' : '****'}
              </span>
            </div>
            <button className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-[13px] font-bold shadow-md active:bg-blue-700 transition-colors">
              充值
            </button>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="bg-white rounded-xl mt-3 p-4 shadow-sm grid grid-cols-3 gap-y-4">
          <div className="flex flex-col items-center gap-1.5 px-1 px-2">
            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-400">
              <Bell size={20} />
            </div>
            <span className="text-slate-600 text-[10px] font-medium text-center">站内消息</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-1 px-2">
            <div className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
              <Lock size={20} />
            </div>
            <span className="text-slate-600 text-[10px] font-medium text-center">隐私协议</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-1 px-2">
            <div className="w-10 h-10 rounded-full bg-violet-50 flex items-center justify-center text-violet-400">
              <Edit3 size={20} />
            </div>
            <span className="text-slate-600 text-[10px] font-medium text-center">反馈建议</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-1 px-2">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-400">
              <MessageCircle size={20} />
            </div>
            <span className="text-slate-600 text-[10px] font-medium text-center">联系客服</span>
          </div>
        </div>

        {/* Apply Author */}
        <div className="bg-white rounded-xl mt-3 p-2.5 shadow-sm">
           <button className="w-full flex items-center justify-center gap-2 text-slate-800 font-bold text-xs tracking-wider py-0.5">
             <FileEdit size={16} className="text-yellow-500" />
             申请作者
           </button>
        </div>
      </div>
    </div>
  );
};

// --- Page: Article Detail ---

const DetailPage = ({ id, onBack, onUnlock }: { id: string, onBack: () => void, onUnlock: () => void }) => {
  const article = ARTICLES.find(a => a.id === id);
  if (!article) return null;

  return (
    <div className="min-h-screen bg-[#fdf9f0] pb-24">
      {/* Header bar and content */}
      <div className="bg-white px-3 py-2 flex items-center justify-between sticky top-0 z-50 border-b border-slate-50">
        <button onClick={onBack} className="text-slate-400 flex items-center text-[13px] font-medium gap-0.5">
          <ChevronLeft size={18} /> 返回
        </button>
        <div className="flex items-center gap-1.5 bg-[#7a1b1b] px-2.5 py-1 rounded-full shrink-0">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="text-white text-[11px] font-medium">商户S4745112563</span>
        </div>
        <div className="w-10"></div>
      </div>

      <div className="px-3 pt-4">
        <h2 className="text-slate-800 font-bold text-lg leading-snug">
          {article.period && <span className="mr-1.5">{article.period}</span>}
          {article.title}
        </h2>
        <p className="text-slate-400 text-[10px] mt-1.5">发布于 {article.date}</p>

        {/* Disclaimer */}
        <div className="bg-white rounded-xl mt-4 p-3 border border-slate-50 shadow-sm relative pt-6">
          <div className="absolute top-0 left-3 -translate-y-1/2 bg-orange-400 text-white text-[10px] px-3 py-0.5 rounded-full font-bold shadow-sm">免责声明</div>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            本付费内容为电子虚拟物品，解锁后不支持退款，所有文字、图片仅供参考，不保证连续性及任何承诺，自愿付费谨慎购买下单，购买即接受协议，本声明具有法律效力依据，请悉知！
          </p>
        </div>

        {/* Locked Content */}
        <div className="bg-white rounded-xl mt-5 p-4 border border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 relative overflow-hidden">
          <div className="absolute top-0 left-0 bg-orange-400 text-white text-[9px] px-2 py-0.5 rounded-br-lg font-bold">隐藏内容</div>
          
          <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mt-2">
             <Gift size={28} className="text-orange-400" />
          </div>
          
          <p className="text-slate-800 font-bold text-base mb-2 text-center px-2">打赏解锁隐藏内容</p>
        </div>

        {/* Past Records */}
        <div className="mt-6 bg-white rounded-xl overflow-hidden shadow-sm">
           <div className="bg-orange-400 text-white text-[10px] inline-block px-3 py-1 font-bold mb-1">往期记录</div>
           
           <div className="divide-y divide-slate-100 px-3">
              {[111, 110, 109].map((period) => (
                <div key={period} className="py-3 relative">
                  <h4 className="text-slate-800 font-bold text-[13px]">{period}期 【哪吒闹海】 三中三 2 组</h4>
                  <p className="text-slate-700 text-[11px] font-medium mt-1 leading-snug">
                    {period}期<br/>
                    {Math.floor(Math.random() * 20 + 10)}-{Math.floor(Math.random() * 20 + 20)}-{Math.floor(Math.random() * 20 + 30)}<br/>
                    {Math.floor(Math.random() * 20 + 10)}-{Math.floor(Math.random() * 20 + 20)}-{Math.floor(Math.random() * 20 + 30)}
                  </p>
                  <p className="text-slate-400 text-[9px] mt-1.5">发布于：2026-04-{22 - (112 - period)} 12:35</p>
                  
                  {/* Stamp */}
                  <div className={`absolute top-2 right-1 w-11 h-11 border-2 rounded-full flex items-center justify-center opacity-70 transform -rotate-12 ${period === 110 ? 'border-zinc-500 text-zinc-500' : 'border-red-400 text-red-500'}`}>
                    <span className="font-bold text-base">{period === 110 ? '黑' : '红'}</span>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 flex items-center justify-between px-3 z-50 pb-safe shadow-[0_-4px_12px_rgba(0,0,0,0.05)] max-w-[480px] mx-auto">
        <div className="flex flex-col">
          <span className="text-slate-500 text-[9px]">知识无价，支持有价：</span>
          <span className="font-bold text-base text-gold-dark">{article.price?.toFixed(2)}元</span>
        </div>
        <button 
          onClick={onUnlock}
          className="golden-gradient text-white font-bold px-7 py-2 rounded-full text-sm shadow-md"
        >
           打赏解锁
        </button>
      </div>
    </div>
  );
};

// --- Modal: Payment Modal ---

const PaymentModal = ({ isOpen, onClose, price }: { isOpen: boolean, onClose: () => void, price: number }) => {
  const [method, setMethod] = useState<'beans' | 'alipay' | 'wechat'>('alipay');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[200] max-w-[480px] mx-auto"
          />
          <motion.div 
            initial={{ y: '100%' }} 
            animate={{ y: 0 }} 
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-white z-[201] rounded-t-2xl px-5 pt-4 pb-8 max-w-[480px] mx-auto"
          >
            <h3 className="text-slate-800 text-center font-bold text-base mb-5">支付金额：¥ {price.toFixed(2)}</h3>

            <div className="flex flex-col gap-4">
              {/* Gold Beans */}
              <div onClick={() => setMethod('beans')} className="flex items-center justify-between group cursor-pointer border-b border-slate-50 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full border border-slate-100 flex items-center justify-center p-2 shrink-0">
                    <div className="w-full h-full rounded-full border-2 border-slate-800 flex items-center justify-center text-[9px] font-bold">¥</div>
                  </div>
                  <div className="flex flex-col -gap-0.5">
                    <span className="text-slate-800 font-bold text-[14px]">金豆支付</span>
                    <span className="text-slate-400 text-[11px]">金豆余额：0.00 <span className="text-blue-500 ml-0.5">充值金豆</span></span>
                  </div>
                </div>
                <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-colors ${method === 'beans' ? 'border-blue-500 bg-blue-500' : 'border-slate-200'}`}>
                   {method === 'beans' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>

              {/* Alipay */}
              <div onClick={() => setMethod('alipay')} className="flex items-center justify-between group cursor-pointer border-b border-slate-50 pb-4">
                <div className="flex items-center gap-3">
                   <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                      <img src="https://img.icons8.com/color/48/alipay.png" alt="alipay" className="w-7 h-7" />
                   </div>
                   <span className="text-slate-800 font-bold text-[14px]">支付宝</span>
                </div>
                <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-colors ${method === 'alipay' ? 'border-blue-500 bg-blue-500' : 'border-slate-200'}`}>
                  {method === 'alipay' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-white">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              </div>

              {/* WeChat */}
              <div onClick={() => setMethod('wechat')} className="flex items-center justify-between group cursor-pointer pb-2">
                <div className="flex items-center gap-3">
                   <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                      <img src="https://img.icons8.com/color/48/weixinduo.png" alt="wechat" className="w-7 h-7" />
                   </div>
                   <span className="text-slate-800 font-bold text-[14px]">微信支付</span>
                </div>
                <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-colors ${method === 'wechat' ? 'border-blue-500 bg-blue-500' : 'border-slate-200'}`}>
                   {method === 'wechat' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button 
                onClick={onClose}
                className="bg-slate-50 text-slate-800 font-bold py-2.5 rounded-xl text-sm transition-colors hover:bg-slate-100"
              >
                取消
              </button>
              <button className="bg-blue-500 text-white font-bold py-2.5 rounded-xl text-sm shadow-md shadow-blue-50 transition-colors hover:bg-blue-600">
                立即付款
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [isPayOpen, setIsPayOpen] = useState(false);

  useEffect(() => {
    // Reset detail view if tab changes
    setDetailId(null);
  }, [activeTab]);

  const selectedArticle = ARTICLES.find(a => a.id === detailId);

  return (
    <div className="max-w-[480px] mx-auto min-h-screen bg-bg-gray relative border-x border-slate-100 no-scrollbar">
      <div className="">
        <AnimatePresence mode="wait">
          {detailId ? (
            <motion.div 
              key="detail"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-0 z-[80] bg-white"
            >
              <DetailPage 
                id={detailId} 
                onBack={() => setDetailId(null)} 
                onUnlock={() => setIsPayOpen(true)}
              />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {activeTab === 'home' && <HomePage onDetail={(id) => setDetailId(id)} />}
              {activeTab === 'orders' && <OrdersPage />}
              {activeTab === 'profile' && <ProfilePage />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!detailId && <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />}

      <PaymentModal 
        isOpen={isPayOpen} 
        onClose={() => setIsPayOpen(false)} 
        price={selectedArticle?.price || 0} 
      />
    </div>
  );
}
