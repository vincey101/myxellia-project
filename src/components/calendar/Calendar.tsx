import React, { useMemo, useState } from "react";
import styles from './Calendar.module.css';
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

interface CalendarProps {
  initialMonth?: Date;
  monthsToShow?: number;
  onSelect?: (date: Date) => void;
  isOpen: boolean;
  onClose: () => void;
}

// Helper functions
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dowShort = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function startOfMonth(d: Date): Date { return new Date(d.getFullYear(), d.getMonth(), 1); }
function endOfMonth(d: Date): Date { return new Date(d.getFullYear(), d.getMonth() + 1, 0); }
function addMonths(d: Date, n: number): Date { return new Date(d.getFullYear(), d.getMonth() + n, 1); }
function isSameDay(a: Date | null, b: Date | null): boolean { 
  return Boolean(a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()); 
}

interface CalendarCell {
  date: Date;
  inCurrentMonth: boolean;
}

function monthMatrix(baseDate: Date): CalendarCell[] {
  const first = startOfMonth(baseDate);
  const last = endOfMonth(baseDate);
  const startOffset = first.getDay();
  const cells: CalendarCell[] = [];

  const gridStart = new Date(first);
  gridStart.setDate(first.getDate() - startOffset);

  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    const inCurrentMonth = d.getMonth() === baseDate.getMonth();
    cells.push({ date: d, inCurrentMonth });
  }
  return cells;
}

const Calendar: React.FC<CalendarProps> = ({
  initialMonth = new Date(),
  monthsToShow = 1,
  onSelect,
  isOpen,
  onClose
}) => {
  const [startMonth, setStartMonth] = useState<Date>(startOfMonth(initialMonth));
  const [selected, setSelected] = useState<Date | null>(null);
  const today = new Date();

  const months = useMemo(() => {
    return Array.from({ length: monthsToShow }, (_, i) => addMonths(startMonth, i));
  }, [startMonth, monthsToShow]);

  const selectDate = (d: Date) => {
    setSelected(d);
    onSelect?.(d);
  };

  const isToday = (date: Date) => {
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const formatDayNumber = (date: Date) => {
    if (date.getDate() === 1) {
      return `${monthShort[date.getMonth()]} ${date.getDate()}`;
    }
    return date.getDate().toString();
  };

  const goPrev = () => setStartMonth(addMonths(startMonth, -monthsToShow));
  const goNext = () => setStartMonth(addMonths(startMonth, monthsToShow));

  if (!isOpen) return null;

  return (
    <div className={styles.calendarContainer}>
      <div className={styles.calendarHeader}>
        <div className={styles.headerTitle}>
          <button onClick={onClose} className={styles.backButton}>
            <ArrowBackIcon />
          </button>
          <span>Calendar</span>
        </div>
        <button onClick={onClose} className={styles.closeButton}>
          <CloseIcon />
        </button>
      </div>

      <div className={styles.calWrap}>
        <div className={styles.calTopbar}>
          <button className={styles.navBtn} onClick={goPrev} aria-label="Previous month">
            <ArrowLeftIcon />
          </button>
          <div className={styles.title}>
            {monthNames[startMonth.getMonth()]} {startMonth.getFullYear()}
          </div>
          <button className={styles.navBtn} onClick={goNext} aria-label="Next month">
            <ArrowRightIcon />
          </button>
        </div>

        {months.map((mDate, idx) => {
          const grid = monthMatrix(mDate);

          return (
            <div className={styles.calPanel} key={idx}>
              <div className={styles.calendarGrid}>
                <div className={styles.weekdayHeader}>
                  {dowShort.map((day) => (
                    <div key={day} className={styles.weekday}>{day}</div>
                  ))}
                </div>
                <div className={styles.daysGrid}>
                  {grid.map(({ date, inCurrentMonth }, i) => {
                    const selectedCls = isSameDay(date, selected) ? styles.selected : '';
                    const dimCls = inCurrentMonth ? '' : styles.dim;
                    const todayCls = isToday(date) ? styles.today : '';

                    return (
                      <button
                        key={i}
                        className={`${styles.dayCell} ${selectedCls} ${dimCls} ${todayCls}`}
                        onClick={() => selectDate(date)}
                        title={date.toDateString()}
                      >
                        <span className={styles.dayNumber}>
                          {formatDayNumber(date)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
