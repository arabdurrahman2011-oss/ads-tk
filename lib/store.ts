import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { format } from 'date-fns';

export type WithdrawalMethod = 'bKash' | 'Nagad' | 'Upay' | 'Rocket' | 'Bank Transfer' | 'Binance (USDT)';

export interface Withdrawal {
  id: string;
  amount: number;
  method: WithdrawalMethod;
  account: string;
  status: 'Pending' | 'Completed' | 'Rejected';
  date: string;
}

interface AppState {
  totalEarnings: number;
  dailyEarnings: number;
  totalAds: number;
  dailyAds: number;
  website1Visited: boolean;
  website2Visited: boolean;
  totalWithdraw: number;
  withdrawalHistory: Withdrawal[];
  lastActiveDate: string;
  theme: 'light' | 'dark';
  
  // Actions
  watchAd: () => void;
  visitWebsite: (id: 1 | 2) => void;
  requestWithdrawal: (withdrawal: Omit<Withdrawal, 'id' | 'status' | 'date'>) => void;
  checkDailyReset: () => void;
  toggleTheme: () => void;
}

const DAILY_ADS_LIMIT = 25;
const AD_REWARD = 5;
const WEBSITE_REWARD = 50;

const getTodayDateString = () => format(new Date(), 'yyyy-MM-dd');

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      totalEarnings: 0,
      dailyEarnings: 0,
      totalAds: 0,
      dailyAds: 0,
      website1Visited: false,
      website2Visited: false,
      totalWithdraw: 0,
      withdrawalHistory: [],
      lastActiveDate: getTodayDateString(),
      theme: 'dark',

      checkDailyReset: () => {
        const today = getTodayDateString();
        if (get().lastActiveDate !== today) {
          set({
            dailyEarnings: 0,
            dailyAds: 0,
            website1Visited: false,
            website2Visited: false,
            lastActiveDate: today,
          });
        }
      },

      watchAd: () => {
        get().checkDailyReset();
        const state = get();
        if (state.dailyAds < DAILY_ADS_LIMIT) {
          set({
            dailyAds: state.dailyAds + 1,
            totalAds: state.totalAds + 1,
            dailyEarnings: state.dailyEarnings + AD_REWARD,
            totalEarnings: state.totalEarnings + AD_REWARD,
          });
        }
      },

      visitWebsite: (id) => {
        get().checkDailyReset();
        const state = get();
        if (id === 1 && !state.website1Visited) {
          set({
            website1Visited: true,
            dailyEarnings: state.dailyEarnings + WEBSITE_REWARD,
            totalEarnings: state.totalEarnings + WEBSITE_REWARD,
          });
        } else if (id === 2 && !state.website2Visited) {
          set({
            website2Visited: true,
            dailyEarnings: state.dailyEarnings + WEBSITE_REWARD,
            totalEarnings: state.totalEarnings + WEBSITE_REWARD,
          });
        }
      },

      requestWithdrawal: (withdrawalData) => {
        const state = get();
        const newWithdrawal: Withdrawal = {
          ...withdrawalData,
          id: Math.random().toString(36).substring(2, 9),
          status: 'Pending',
          date: new Date().toISOString(),
        };

        set({
          totalWithdraw: state.totalWithdraw + withdrawalData.amount,
          withdrawalHistory: [newWithdrawal, ...state.withdrawalHistory],
        });
      },

      toggleTheme: () => {
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }));
      },
    }),
    {
      name: 'adrewards-storage',
    }
  )
);
