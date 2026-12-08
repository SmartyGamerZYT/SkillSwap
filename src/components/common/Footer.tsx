import React from 'react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { setCurrentTab } = useApp();

  return (
    <footer className="bg-white border-t border-[#e5e5e5] mt-16 pt-10 pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10">

          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src="/logo.png" alt="SkillSwap" className="w-6 h-6 object-contain" />
              <span className="font-display text-xl uppercase tracking-wider text-[#111111]">SKILLSWAP</span>
            </div>
            <p className="text-xs text-[#707072] leading-relaxed">
              Peer-to-peer campus skill exchange.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#111111] mb-3">
              LEARN
            </h4>
            <ul className="space-y-2 text-xs text-[#707072] font-medium">
              <li><button onClick={() => setCurrentTab('search')} className="hover:text-[#111111]">Peer Mentors</button></li>
              <li><button onClick={() => setCurrentTab('study_tracker')} className="hover:text-[#111111]">Focus Monitor</button></li>
              <li><button onClick={() => setCurrentTab('skills')} className="hover:text-[#111111]">Skill Quizzes</button></li>
              <li><button onClick={() => setCurrentTab('resume')} className="hover:text-[#111111]">Resume Builder</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#111111] mb-3">
              CREDITS
            </h4>
            <ul className="space-y-2 text-xs text-[#707072] font-medium">
              <li><button onClick={() => setCurrentTab('wallet')} className="hover:text-[#111111]">Wallet & Withdrawals</button></li>
              <li><button onClick={() => setCurrentTab('leaderboard')} className="hover:text-[#111111]">Leaderboard</button></li>
              <li><button onClick={() => setCurrentTab('portfolio')} className="hover:text-[#111111]">Portfolio</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#111111] mb-3">
              SESSIONS
            </h4>
            <ul className="space-y-2 text-xs text-[#707072] font-medium">
              <li><button onClick={() => setCurrentTab('live_room')} className="hover:text-[#111111]">Live Video Room</button></li>
              <li><button onClick={() => setCurrentTab('messages')} className="hover:text-[#111111]">Messages</button></li>
              <li><button onClick={() => setCurrentTab('requests')} className="hover:text-[#111111]">Session Requests</button></li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-[#e5e5e5] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#707072]">
          <span className="font-bold text-[#111111]">SKILLSWAP</span>
          <span>© 2026 SkillSwap. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};
