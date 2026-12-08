import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppProvider } from '../context/AppContext';
import { WalletView } from '../components/wallet/WalletView';

describe('WalletView', () => {
  beforeEach(() => {
    localStorage.setItem(
      'skillswap_users',
      JSON.stringify([
        {
          id: 'usr_wallet_1',
          name: 'Wallet Tester',
          email: 'wallet@campus.edu',
          department: 'Computer Science & Engineering',
          year: '3rd Year',
          bio: 'Testing wallet',
          avatar: '',
          walletBalance: 60,
          tokens: 60,
          skillpoints: 60,
          escrowBalance: 10,
          totalHoursTaught: 2,
          totalHoursLearned: 1,
          avgRating: 4.9,
          reviewCount: 2,
          badges: [],
          joinedAt: '2026-01-01',
        },
      ])
    );
    localStorage.setItem('skillswap_current_user_id', 'usr_wallet_1');
  });

  it('displays wallet balance and opens withdraw modal with accessible dialog role', () => {
    render(
      <AppProvider>
        <WalletView />
      </AppProvider>
    );

    expect(screen.getByText('WALLET & CREDITS')).toBeInTheDocument();
    const withdrawBtn = screen.getByRole('button', { name: /Withdraw/i });
    fireEvent.click(withdrawBtn);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});
