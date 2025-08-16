import React from 'react';
import styles from './Budget.module.css';
import budgetIcon from '../../assets/media.svg';
import settingIcon from '../../assets/setting.svg';
import trendUpIcon from '../../assets/trend-up.svg';
import barIcon from '../../assets/bar.svg';

interface BudgetProps {
  isOpen: boolean;
  onClose: () => void;
}

const Budget: React.FC<BudgetProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
        <div className={styles.budgetIconContainer}>
          <img src={budgetIcon} alt="Budget" className={styles.budgetIcon} />
        </div>
        
        <div className={styles.contentSection}>
          <div className={styles.featureItem}>
            <div className={styles.iconWrapper}>
              <img src={settingIcon} alt="Settings" />
            </div>
            <div className={styles.textContent}>
              <h2>Set up annual budgets by account category</h2>
              <p>Allocate funds across income and expense lines with full visibility.</p>
            </div>
          </div>

          <div className={styles.featureItem}>
            <div className={styles.iconWrapper}>
              <img src={trendUpIcon} alt="Trend" />
            </div>
            <div className={styles.textContent}>
              <h2>Track actuals vs budget in real time</h2>
              <p>See how your community is performing against plan, month by month.</p>
            </div>
          </div>

          <div className={styles.featureItem}>
            <div className={styles.iconWrapper}>
              <img src={barIcon} alt="Bar Chart" />
            </div>
            <div className={styles.textContent}>
              <h2>Adjust figures and forecast with ease</h2>
              <p>Edit amounts, apply percentage changes, or roll forward last year's data—all in one place.</p>
            </div>
          </div>

          <button className={styles.createButton}>Create Budget</button>
        </div>
      </div>
    </div>
  );
};

export default Budget; 