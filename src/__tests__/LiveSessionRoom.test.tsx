import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AppProvider } from '../context/AppContext';
import { LiveSessionRoom } from '../components/sessions/LiveSessionRoom';

describe('LiveSessionRoom', () => {
  const getUserMediaMock = vi.fn().mockResolvedValue({
    getTracks: () => [{ stop: vi.fn(), enabled: true }],
    getVideoTracks: () => [{ enabled: true, stop: vi.fn() }],
    getAudioTracks: () => [{ enabled: true, stop: vi.fn() }],
  });

  beforeEach(() => {
    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: { getUserMedia: getUserMediaMock },
    });
    getUserMediaMock.mockClear();

    localStorage.setItem(
      'skillswap_users',
      JSON.stringify([
        {
          id: 'usr_alice',
          name: 'Alice Host',
          email: 'alice@campus.edu',
          department: 'Computer Science',
          year: '3rd Year',
          bio: 'CS Mentor',
          avatar: '',
          walletBalance: 50,
          tokens: 50,
          skillpoints: 50,
          escrowBalance: 0,
          totalHoursTaught: 2,
          totalHoursLearned: 1,
          avgRating: 4.9,
          reviewCount: 3,
          badges: [],
          joinedAt: '2026-01-01',
        },
        {
          id: 'usr_bob',
          name: 'Bob Learner',
          email: 'bob@campus.edu',
          department: 'Computer Science',
          year: '2nd Year',
          bio: 'Learner',
          avatar: '',
          walletBalance: 50,
          tokens: 50,
          skillpoints: 50,
          escrowBalance: 0,
          totalHoursTaught: 0,
          totalHoursLearned: 1,
          avgRating: 4.8,
          reviewCount: 1,
          badges: [],
          joinedAt: '2026-01-02',
        },
      ])
    );
    localStorage.setItem('skillswap_current_user_id', 'usr_alice');
    localStorage.setItem(
      'skillswap_live_sessions',
      JSON.stringify([
        {
          id: 'ls_1',
          requestId: 'req_1',
          teacherId: 'usr_alice',
          teacherName: 'Alice Host',
          learnerId: 'usr_bob',
          learnerName: 'Bob Learner',
          topic: 'React Hooks Deep Dive',
          startTime: new Date().toISOString(),
          tokenAmount: 20,
          status: 'in_progress',
        },
      ])
    );
    localStorage.setItem(
      'skillswap_requests',
      JSON.stringify([
        {
          id: 'req_2',
          learnerId: 'usr_bob',
          learnerName: 'Bob Learner',
          teacherId: 'usr_alice',
          teacherName: 'Alice Host',
          skillName: 'TypeScript Generics',
          requestedDate: '2026-12-10',
          requestedTime: '5:00 PM',
          tokenPrice: 15,
          status: 'pending_teacher',
          message: 'Need help with generics',
          createdAt: new Date().toISOString(),
        },
      ])
    );
  });

  it('opens in the lobby showing upcoming and requested sessions without auto-starting camera', () => {
    render(
      <AppProvider>
        <LiveSessionRoom />
      </AppProvider>
    );

    expect(screen.getByText('UPCOMING & REQUESTED SESSIONS')).toBeInTheDocument();
    expect(screen.getByText('React Hooks Deep Dive')).toBeInTheDocument();
    expect(screen.getByText('TypeScript Generics')).toBeInTheDocument();
    expect(getUserMediaMock).not.toHaveBeenCalled();
  });

  it('starts the camera and connects the session only when clicking Host & Join Live VC', async () => {
    render(
      <AppProvider>
        <LiveSessionRoom />
      </AppProvider>
    );

    const joinBtn = screen.getByRole('button', { name: /Host & Join Live VC/i });
    fireEvent.click(joinBtn);

    await waitFor(() => {
      expect(getUserMediaMock).toHaveBeenCalledTimes(1);
    });

    expect(screen.getByText(/Waiting for Bob Learner to join/i)).toBeInTheDocument();

    const backBtn = screen.getByRole('button', { name: /Back to session lobby/i });
    fireEvent.click(backBtn);

    expect(screen.getByText('UPCOMING & REQUESTED SESSIONS')).toBeInTheDocument();
  });
});
