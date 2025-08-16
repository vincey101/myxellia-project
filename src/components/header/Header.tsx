import React, { useState } from 'react';
import styles from './Header.module.css';
import logo from '../../assets/logo.svg';
import notificationIcon from '../../assets/notifications.svg';
import budgetIcon from '../../assets/budget.svg';
import calendarIcon from '../../assets/calendar.svg';
import chatIcon from '../../assets/chat.svg';
import Budget from '../budget/Budget';
import Calendar from '../calendar/Calendar';

const Header = () => {
  const userInitial = 'D';
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const userInfo = {
    name: 'Dylan Frank',
    email: 'dylanfran96@gmail.com'
  };

  const handleDateSelect = (date: Date) => {
    console.log('Selected date:', date);
    // Handle date selection
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logoContainer}>
          <div className={styles.logo}>
            <img
              src={logo}
              alt="Myxellia Logo"
              width={120}
              height={40}
            />
          </div>
        </div>

        <div className={styles.rightSection}>
          <div className={styles.iconGroup}>
            <div className={styles.iconWrapper}>
              <img
                src={notificationIcon}
                alt="Notifications"
                width={24}
                height={24}
              />
            </div>
            <div className={styles.iconWrapper} onClick={() => setIsBudgetOpen(true)}>
              <img
                src={budgetIcon}
                alt="Invoice"
                width={24}
                height={24}
              />
              <div className={styles.tooltip}>Budgeting</div>
            </div>
            <div className={styles.iconWrapper} onClick={() => setIsCalendarOpen(true)}>
              <img
                src={calendarIcon}
                alt="Calendar"
                width={24}
                height={24}
              />
              <div className={styles.tooltip}>Calendar</div>
            </div>
            <div className={styles.iconWrapper}>
              <img
                src={chatIcon}
                alt="Chat"
                width={24}
                height={24}
              />
            </div>
          </div>
          
          <div className={styles.userProfile}>
            <div className={styles.userInitial}>{userInitial}</div>
            <div className={styles.profileDropdown}>
              <div className={styles.userName}>{userInfo.name}</div>
              <div className={styles.userEmail}>{userInfo.email}</div>
            </div>
          </div>
        </div>
      </header>

      <Budget isOpen={isBudgetOpen} onClose={() => setIsBudgetOpen(false)} />
      <Calendar 
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        onSelect={handleDateSelect}
        initialMonth={new Date()}
      />
    </>
  );
};

export default Header; 