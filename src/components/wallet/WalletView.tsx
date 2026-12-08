import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Zap, Lock, ArrowDownLeft, ArrowUpRight,
  Banknote, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Modal } from '../common/Modal';

const WITHDRAW_METHODS = [
  { id: 'UPI', label: 'UPI', placeholder: 'yourname@upi' },
  { id: 'Bank Transfer', label: 'Bank Transfer', placeholder: 'Account No. / IFSC' },
  { id: 'PayPal', label: 'PayPal', placeholder: 'email@example.com' },
  { id: 'Campus Voucher', label: 'Campus Voucher', placeholder: 'Student ID' },
];

export const WalletView: React.FC = () => {
  const {
    currentUser,
    transactions,
    grantStarterTokens,
    withdrawCredits,
  } = useApp();

  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('20');
  const [withdrawMethod, setWithdrawMethod] = useState('UPI');
  const [destination, setDestination] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const userTransactions = transactions.filter(t => t.userId === currentUser.id);

  const totalEarned = userTransactions
    .filter(t => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const totalSpent = userTransactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  const handleDemoGrant = () => {
    grantStarterTokens(currentUser.id, 50, 'Semester Learning Stipend');
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = withdrawCredits(Number(withdrawAmount), withdrawMethod, destination);
    if (res.success) {
      setFeedback({ type: 'success', text: res.message });
      setDestination('');
      setTimeout(() => {
        setIsWithdrawOpen(false);
        setFeedback(null);
      }, 1400);
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  };

  const selectedMethodObj = WITHDRAW_METHODS.find(m => m.id === withdrawMethod) || WITHDRAW_METHODS[0];

  return (
<<<<<<< HEAD
    <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 py-8 space-y-8 pb-16">

      {/* Header */}
      <div className="border-b border-hairline pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
=======
    <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 py-8 space-y-10 pb-16">
      
      {/* Header */}
      <div className="border-b border-hairline pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mute mb-2">
            <span>CAMPUS SKILLPOINTS LEDGER (PRD 3.12)</span>
          </div>
>>>>>>> 4d60385fac3849c6fcb03cf2f7780f2b5d0cbef8
          <h1 className="font-display text-4xl sm:text-6xl text-ink uppercase tracking-tight">
            WALLET & CREDITS
          </h1>
<<<<<<< HEAD
          <p className="text-xs sm:text-sm text-mute mt-1">
            Manage your credits, escrow holds, and withdrawals.
=======
          <p className="text-xs sm:text-sm text-mute font-normal mt-1 max-w-2xl">
            Append-only financial ledger for university peer learning. SkillPoints are strictly non-monetary, held in escrow during booked sessions, and released upon confirmed peer completion.
>>>>>>> 4d60385fac3849c6fcb03cf2f7780f2b5d0cbef8
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setFeedback(null);
              setIsWithdrawOpen(true);
            }}
            className="btn-primary text-xs py-2.5 px-5 flex items-center gap-1.5"
          >
            <Banknote className="w-3.5 h-3.5" />
            <span>WITHDRAW CREDITS</span>
          </button>

          <button
            onClick={handleDemoGrant}
            className="btn-secondary text-xs py-2.5 px-4 flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-ink" />
            <span>+50 ⚡ GRANT</span>
          </button>
        </div>
      </div>

      {/* Balance Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-ink text-on-primary p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-hairline">
            <span>Available</span>
            <Zap className="w-4 h-4 text-on-primary fill-on-primary" />
          </div>
          <div className="my-4">
            <div className="font-display text-6xl text-on-primary leading-none">
              {currentUser.walletBalance}
            </div>
          </div>
          <div className="text-[11px] text-hairline pt-3 border-t border-canvas/20">
            Ready to use or withdraw
          </div>
        </div>

        <div className="bg-canvas border border-hairline p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-mute">
            <span>In Escrow</span>
            <Lock className="w-4 h-4 text-ink" />
          </div>
          <div className="my-4">
            <div className="font-display text-6xl text-ink leading-none">
              {currentUser.escrowBalance}
            </div>
          </div>
          <div className="text-[11px] text-success font-semibold pt-3 border-t border-hairline-soft">
            Released on completion
          </div>
        </div>

        <div className="bg-canvas border border-hairline p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-mute">
            <span>Total Earned</span>
            <ArrowDownLeft className="w-4 h-4 text-success" />
          </div>
          <div className="my-4">
            <div className="font-display text-6xl text-ink leading-none">
              {totalEarned}
            </div>
          </div>
          <div className="text-[11px] text-mute pt-3 border-t border-hairline-soft">
            Sessions, quizzes & focus
          </div>
        </div>

        <div className="bg-canvas border border-hairline p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-mute">
            <span>Total Outflow</span>
            <ArrowUpRight className="w-4 h-4 text-sale" />
          </div>
          <div className="my-4">
            <div className="font-display text-6xl text-ink leading-none">
              {totalSpent}
            </div>
          </div>
          <div className="text-[11px] text-mute pt-3 border-t border-hairline-soft">
            Bookings & withdrawals
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <section className="bg-canvas border border-hairline p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-hairline">
          <h3 className="font-display text-2xl sm:text-3xl text-ink uppercase tracking-tight">
            TRANSACTIONS ({userTransactions.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-hairline font-bold uppercase text-mute text-[10px] tracking-wider">
                <th className="py-3 px-2">Type</th>
                <th className="py-3 px-2">Description</th>
                <th className="py-3 px-2">Date</th>
                <th className="py-3 px-2">Status</th>
                <th className="py-3 px-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline-soft font-medium">
              {userTransactions.map(tx => (
                <tr key={tx.id} className="hover:bg-soft-cloud/50 transition-colors">
                  <td className="py-3.5 px-2">
                    <span className="px-2 py-0.5 bg-soft-cloud text-ink rounded-full text-[10px] font-bold uppercase tracking-tight">
                      {tx.type.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 px-2 text-ink max-w-md">
                    {tx.description}
                  </td>
                  <td className="py-3.5 px-2 text-mute whitespace-nowrap">
                    {new Date(tx.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3.5 px-2">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase ${
                      tx.status === 'SUCCESS' ? 'text-success' : 'text-mute'
                    }`}>
                      <span>•</span>
                      <span>{tx.status}</span>
                    </span>
                  </td>
                  <td className={`py-3.5 px-2 text-right font-display text-lg ${
                    tx.amount > 0 ? 'text-success' : 'text-sale'
                  }`}>
                    {tx.amount > 0 ? `+${tx.amount}` : tx.amount} ⚡
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Withdraw Credits Modal */}
      <Modal
        isOpen={isWithdrawOpen}
        onClose={() => setIsWithdrawOpen(false)}
        title="WITHDRAW CREDITS"
        maxWidth="md"
      >
        <form onSubmit={handleWithdrawSubmit} className="space-y-4">
          <div className="bg-soft-cloud border border-hairline p-3 flex items-center justify-between text-xs">
            <span className="text-mute font-semibold uppercase">Available Balance</span>
            <span className="font-display text-2xl text-ink">{currentUser.walletBalance} ⚡</span>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-ink">
              Payout Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {WITHDRAW_METHODS.map(method => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setWithdrawMethod(method.id)}
                  className={`py-2 px-3 text-xs font-bold border transition-colors ${
                    withdrawMethod === method.id
                      ? 'bg-ink text-on-primary border-ink'
                      : 'bg-canvas text-ink border-hairline hover:border-ink'
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-ink">
                Credits to Withdraw (Min 10 ⚡)
              </label>
              <button
                type="button"
                onClick={() => setWithdrawAmount(String(currentUser.walletBalance))}
                className="text-[11px] font-bold text-ink underline"
              >
                Max
              </button>
            </div>
            <input
              type="number"
              min={10}
              max={currentUser.walletBalance}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="w-full px-3 py-2 border border-hairline text-sm font-mono focus:outline-none focus:border-ink"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-ink">
              {selectedMethodObj.label} Details
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder={selectedMethodObj.placeholder}
              className="w-full px-3 py-2 border border-hairline text-sm focus:outline-none focus:border-ink"
              required
            />
          </div>

          {feedback && (
            <div className={`p-3 text-xs font-semibold flex items-center gap-2 border ${
              feedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}>
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsWithdrawOpen(false)}
              className="btn-secondary text-xs py-2 px-4"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={currentUser.walletBalance < 10}
              className="btn-primary text-xs py-2 px-5 disabled:opacity-50"
            >
              Confirm Withdrawal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
