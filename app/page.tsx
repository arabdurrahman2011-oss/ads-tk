"use client";

import { useStore } from '@/lib/store';
import { Play, Globe, CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export default function HomePage() {
  const { 
    totalEarnings, dailyEarnings, totalAds, dailyAds, 
    website1Visited, website2Visited, watchAd, visitWebsite
  } = useStore();

  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [adProgress, setAdProgress] = useState(0);

  const handleWatchAd = () => {
    if (dailyAds >= 25) {
      toast.error('Daily ads limit reached!');
      return;
    }

    setIsWatchingAd(true);
    setAdProgress(0);

    const duration = 3000;
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setAdProgress((currentStep / steps) * 100);

      if (currentStep >= steps) {
        clearInterval(interval);
        watchAd();
        setIsWatchingAd(false);
        toast.success('Reward added: 5 ৳');
      }
    }, intervalTime);
  };

  const handleVisitWebsite = (id: 1 | 2) => {
    if (id === 1 && website1Visited) return;
    if (id === 2 && website2Visited) return;

    visitWebsite(id);
    toast.success('Reward added: 50 ৳');
    window.open('https://google.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="p-3 space-y-2.5 pt-2 flex flex-col h-full justify-evenly">
      <div className="flex justify-between items-center shrink-0">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
          Ads Reward
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-2 shrink-0">
        <StatCard title="Total Earnings" value={`${totalEarnings} ৳`} />
        <StatCard title="Daily Earnings" value={`${dailyEarnings} ৳`} />
        <StatCard title="Total Ads" value={totalAds} />
        <StatCard title="Daily Ads" value={`${dailyAds} / 25`} />
      </div>

      <div className="space-y-1.5 shrink-0">
        <h2 className="text-[13px] font-bold px-1">Daily Bonus Tasks</h2>
        
        <TaskCard 
          title="Visit Website 1"
          reward="50 ৳"
          completed={website1Visited}
          onClick={() => handleVisitWebsite(1)}
        />
        
        <TaskCard 
          title="Visit Website 2"
          reward="50 ৳"
          completed={website2Visited}
          onClick={() => handleVisitWebsite(2)}
        />
      </div>

      <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 shrink-0">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h2 className="text-sm font-bold">Watch Ads</h2>
            <p className="text-[10px] text-gray-500">Reward Per Ad: 5 ৳</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-semibold px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full">
              {25 - dailyAds} left
            </span>
          </div>
        </div>

        <div className="relative h-1.5 bg-gray-100 rounded-full mb-3 overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(dailyAds / 25) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <button
          onClick={handleWatchAd}
          disabled={isWatchingAd || dailyAds >= 25}
          className="w-full relative overflow-hidden bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold py-2 px-4 rounded-lg flex items-center justify-center transition-all active:scale-[0.98]"
        >
          <AnimatePresence mode="wait">
            {isWatchingAd ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center space-x-2"
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Watching... {Math.round(adProgress)}%</span>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center space-x-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Ad Now</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          {isWatchingAd && (
            <div 
              className="absolute left-0 top-0 bottom-0 bg-black/20"
              style={{ width: `${adProgress}%` }}
            />
          )}
        </button>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center text-center">
      <div className="text-base font-bold">{value}</div>
      <div className="text-[9px] text-gray-500 font-medium uppercase tracking-wide">{title}</div>
    </div>
  );
}

function TaskCard({ title, reward, completed, onClick }: { title: string; reward: string; completed: boolean; onClick: () => void }) {
  return (
    <div className={`flex items-center justify-between p-2 rounded-xl border ${completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-100 shadow-sm'}`}>
      <div className="flex items-center space-x-2">
        <div className={`w-7 h-7 rounded-full flex items-center justify-center ${completed ? 'bg-green-100 text-green-600' : 'bg-indigo-100 text-indigo-600'}`}>
          {completed ? <CheckCircle2 className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
        </div>
        <div>
          <h3 className={`text-[13px] font-semibold ${completed ? 'text-gray-500' : 'text-gray-900'}`}>{title}</h3>
          <p className="text-[9px] text-green-600 font-medium">Reward: {reward}</p>
        </div>
      </div>
      
      <button 
        onClick={onClick}
        disabled={completed}
        className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors ${completed ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}
      >
        {completed ? 'Done' : 'Visit'}
      </button>
    </div>
  );
}
