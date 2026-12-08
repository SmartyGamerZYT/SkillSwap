import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppProvider, useApp } from '../context/AppContext';
import { Navbar } from '../components/common/Navbar';

const TabReader = () => {
  const { currentTab } = useApp();
  return <div data-testid="active-tab">{currentTab}</div>;
};

describe('Navbar', () => {
  beforeEach(() => {
    localStorage.setItem(
      'skillswap_users',
      JSON.stringify([
        {
          id: 'usr_nav_1',
          name: 'Nav Tester',
          email: 'nav@campus.edu',
          department: 'Computer Science & Engineering',
          year: '2nd Year',
          bio: 'Nav test',
          avatar: '',
          walletBalance: 50,
          tokens: 50,
          skillpoints: 50,
          escrowBalance: 0,
          totalHoursTaught: 0,
          totalHoursLearned: 0,
          avgRating: 0,
          reviewCount: 0,
          badges: [],
          joinedAt: '2026-01-01',
        },
      ])
    );
    localStorage.setItem('skillswap_current_user_id', 'usr_nav_1');
    localStorage.setItem('skillswap_is_logged_in', 'true');
  });

  it('navigates to Live VC tab when LIVE VC is clicked', () => {
    render(
      <AppProvider>
        <Navbar />
        <TabReader />
      </AppProvider>
    );

    const liveVcButtons = screen.getAllByRole('button', { name: /LIVE VC/i });
    fireEvent.click(liveVcButtons[0]);
    expect(screen.getByTestId('active-tab')).toHaveTextContent('live_room');
  });
});
