import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppProvider, useApp } from '../context/AppContext';

const ContextHarness: React.FC = () => {
  const {
    currentUser,
    registerUser,
    withdrawCredits,
    createSessionRequest,
    acceptSessionRequest,
    sessionRequests,
    liveSessions,
  } = useApp();

  const [withdrawMsg, setWithdrawMsg] = React.useState('');

  return (
    <div>
      <div data-testid="user-name">{currentUser?.name || 'none'}</div>
      <div data-testid="balance">{currentUser?.walletBalance ?? 0}</div>
      <div data-testid="requests-count">{sessionRequests.length}</div>
      <div data-testid="live-count">{liveSessions.length}</div>
      <div data-testid="withdraw-msg">{withdrawMsg}</div>

      <button
        onClick={() =>
          registerUser({
            name: 'Kshitij Test',
            email: 'kshitij@campus.edu',
            department: 'Computer Science & Engineering',
            year: '3rd Year',
            bio: 'Bio',
          })
        }
      >
        Register
      </button>
      <button
        onClick={() => {
          const res = withdrawCredits(5, 'UPI', 'kshitij@upi');
          setWithdrawMsg(res.message);
        }}
      >
        WithdrawTooSmall
      </button>
      <button
        onClick={() => {
          const res = withdrawCredits(15, 'UPI', 'kshitij@upi');
          setWithdrawMsg(res.message);
        }}
      >
        WithdrawValid
      </button>
      <button
        onClick={() => {
          createSessionRequest('usr_mentor', 'sk_1', 'React', 'Learn React', '2026-12-10', '4:00 PM', 20, 'Learn React');
        }}
      >
        SendReq
      </button>
      <button
        onClick={() => {
          if (sessionRequests[0]) acceptSessionRequest(sessionRequests[0].id);
        }}
      >
        AcceptFirst
      </button>
    </div>
  );
};

describe('AppContext core workflows', () => {
  it('grants 50 welcome credits on registration and validates withdrawals', () => {
    render(
      <AppProvider>
        <ContextHarness />
      </AppProvider>
    );

    fireEvent.click(screen.getByText('Register'));
    expect(screen.getByTestId('user-name')).toHaveTextContent('Kshitij Test');
    expect(screen.getByTestId('balance')).toHaveTextContent('50');

    fireEvent.click(screen.getByText('WithdrawTooSmall'));
    expect(screen.getByTestId('withdraw-msg')).toHaveTextContent('Minimum withdrawal is 10 credits.');

    fireEvent.click(screen.getByText('WithdrawValid'));
    expect(screen.getByTestId('balance')).toHaveTextContent('35');
  });

  it('creates a session request and promotes it to a live session when accepted', () => {
    localStorage.setItem(
      'skillswap_users',
      JSON.stringify([
        {
          id: 'usr_mentor',
          name: 'Mentor One',
          email: 'mentor@campus.edu',
          department: 'Computer Science',
          year: '4th Year',
          bio: 'Mentor',
          avatar: '',
          walletBalance: 50,
          tokens: 50,
          skillpoints: 50,
          escrowBalance: 0,
          totalHoursTaught: 5,
          totalHoursLearned: 2,
          avgRating: 4.9,
          reviewCount: 4,
          badges: [],
          joinedAt: '2026-01-01',
        },
      ])
    );

    render(
      <AppProvider>
        <ContextHarness />
      </AppProvider>
    );

    fireEvent.click(screen.getByText('Register'));
    fireEvent.click(screen.getByText('SendReq'));
    expect(screen.getByTestId('requests-count')).toHaveTextContent('1');

    fireEvent.click(screen.getByText('AcceptFirst'));
    expect(screen.getByTestId('live-count')).toHaveTextContent('1');
  });
});
