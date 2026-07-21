"use client";

import { useStore, WithdrawalMethod } from '@/lib/store';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { History, Wallet as WalletIcon, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';

const withdrawSchema = z.object({
  method: z.enum(['bKash', 'Nagad', 'Upay', 'Rocket', 'Bank Transfer', 'Binance (USDT)']),
  account: z.string().min(5, 'Enter a valid account number/details'),
  amount: z.number().min(1000, 'Minimum withdrawal is 1000 ৳'),
});

type WithdrawForm = z.infer<typeof withdrawSchema>;

export default function WalletPage() {
  const { totalEarnings, totalWithdraw, withdrawalHistory, requestWithdrawal } = useStore();
  const withdrawableBalance = totalEarnings - totalWithdraw;

  const { register, handleSubmit, formState: { errors }, reset } = useForm<WithdrawForm>({
    resolver: zodResolver(withdrawSchema),
  });

  const onSubmit = (data: WithdrawForm) => {
    if (data.amount > withdrawableBalance) {
      toast.error('Insufficient balance');
      return;
    }
    
    requestWithdrawal({
      method: data.method,
      account: data.account,
      amount: data.amount,
    });
    
    reset();
    toast.success('Withdraw request submitted');
  };

  return (
    <div className="p-2 pt-2 flex flex-col h-full justify-evenly">
      <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600 shrink-0">
        Wallet
      </h1>

      {/* Balances */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-lg p-3 text-white shadow-sm relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 p-1 opacity-10">
          <WalletIcon className="w-12 h-12" />
        </div>
        <div className="relative z-10">
          <p className="text-indigo-100 text-[10px] font-medium mb-0.5">Withdrawable Balance</p>
          <h2 className="text-xl font-bold mb-2">{withdrawableBalance} ৳</h2>
          
          <div className="flex justify-between items-center bg-white/10 rounded-md p-2 backdrop-blur-sm">
            <div>
              <p className="text-[9px] text-indigo-200">Total Earnings</p>
              <p className="text-xs font-semibold">{totalEarnings} ৳</p>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div>
              <p className="text-[9px] text-indigo-200">Total Withdraw</p>
              <p className="text-xs font-semibold">{totalWithdraw} ৳</p>
            </div>
          </div>
        </div>
      </div>

      {/* Withdraw Form */}
      <div className="bg-white rounded-lg p-2 shadow-sm border border-gray-100 shrink-0">
        <div className="flex items-center space-x-1 mb-1.5">
          <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500" />
          <h2 className="text-xs font-bold">Withdraw Funds</h2>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-1.5">
          <div className="flex space-x-1.5">
            <div className="flex-1">
              <label className="block text-[9px] font-medium text-gray-500 mb-0.5">Method</label>
              <select 
                {...register('method')} 
                className="w-full bg-gray-50 border border-gray-200 rounded p-1 text-[10px] focus:ring-1 focus:ring-indigo-500 outline-none"
              >
                <option value="bKash">bKash</option>
                <option value="Nagad">Nagad</option>
                <option value="Upay">Upay</option>
                <option value="Rocket">Rocket</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Binance (USDT)">Binance (USDT)</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-[9px] font-medium text-gray-500 mb-0.5">Amount (Min 1000 ৳)</label>
              <input 
                type="number" 
                {...register('amount', { valueAsNumber: true })} 
                placeholder="1000"
                className="w-full bg-gray-50 border border-gray-200 rounded p-1 text-[10px] focus:ring-1 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-[9px] font-medium text-gray-500 mb-0.5">Account Details</label>
            <input 
              type="text" 
              {...register('account')} 
              placeholder="e.g. 017XXXXXXXX"
              className="w-full bg-gray-50 border border-gray-200 rounded p-1 text-[10px] focus:ring-1 focus:ring-indigo-500 outline-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-semibold py-1.5 rounded transition-colors mt-0.5"
          >
            Submit Request
          </button>
        </form>
      </div>

      {/* Withdrawal History */}
      <div className="bg-white rounded-lg p-2 shadow-sm border border-gray-100 flex-1 flex flex-col min-h-0 mt-1">
        <div className="flex items-center space-x-1 mb-1 shrink-0">
          <History className="w-3.5 h-3.5 text-gray-500" />
          <h2 className="text-xs font-bold">History</h2>
        </div>
        
        <div className="overflow-y-auto flex-1 pr-1 space-y-1.5">
          {withdrawalHistory.length === 0 ? (
            <div className="text-center py-2 text-gray-400 text-[10px]">
              No history yet.
            </div>
          ) : (
            withdrawalHistory.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-1.5 bg-gray-50 rounded border border-gray-100">
                <div className="flex items-center space-x-1.5">
                  <div className={`p-1 rounded-full ${item.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    {item.status === 'Completed' ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                  </div>
                  <div>
                    <p className="font-semibold text-[10px] leading-none mb-0.5">{item.method}</p>
                    <p className="text-[8px] text-gray-500 leading-none">{new Date(item.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[10px] leading-none mb-0.5">{item.amount} ৳</p>
                  <p className={`text-[8px] font-medium leading-none ${item.status === 'Completed' ? 'text-green-600' : item.status === 'Rejected' ? 'text-red-600' : 'text-orange-600'}`}>
                    {item.status}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
