import React, { useState } from 'react';
import styles from './Dashboard.module.css';
import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import dashboardIcon from '../../assets/dashboard.svg';
import listingsIcon from '../../assets/listing.svg';
import usersIcon from '../../assets/users.svg';
import requestIcon from '../../assets/request.svg';
import applicationsIcon from '../../assets/scroll.svg';
import searchIcon from '../../assets/search.svg';
import arrowLeft from '../../assets/arrow-left.svg';
import arrowRight from '../../assets/arrow-right.svg';
// import arrowUp from '../../assets/arrow-up.svg';
import houseIcon from '../../assets/house.svg';
import profileIcon from '../../assets/profile.svg';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import PropertyListings from '../listing/PropertyListings';

const Dashboard = () => {
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [activeTimeframe, setActiveTimeframe] = useState('1 Year');
  const [searchValue, setSearchValue] = useState('');

  const navItems = [
    { icon: dashboardIcon, text: 'Dashboard' },
    { icon: listingsIcon, text: 'Listings' },
    { icon: usersIcon, text: 'Users' },
    { icon: requestIcon, text: 'Request' },
    { icon: applicationsIcon, text: 'Applications' },
  ];

  const timeframes = ['1 Week', '1 Month', '1 Year'];

  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar' as const,
      toolbar: {
        show: false
      },
      background: '#FAFAFA'
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '60%',
        borderRadius: 0,
      },
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      labels: {
        style: {
          colors: '#666',
          fontSize: '12px'
        }
      }
    },
    yaxis: {
      min: 0,
      max: 50,
      labels: {
        formatter: function (value: number) {
          return value + 'm';
        },
        style: {
          colors: '#666',
          fontSize: '12px'
        }
      },
      axisBorder: {
        show: true,
        color: '#E5E7EB'
      },
      axisTicks: {
        show: false
      }
    },
    grid: {
      show: false
    },
    colors: ['#4545FE', '#12B76A', '#F04438'],
    legend: {
      show: false
    }
  };

  const chartSeries = [
    {
      name: 'Series 1',
      data: [35, 5, 15, 15, 10, 35, 25, 25, 35]
    },
    {
      name: 'Series 2',
      data: [28, 28, 8, 25, 25, 45, 35, 8, 32]
    },
    {
      name: 'Series 3',
      data: [10, 10, 5, 10, 8, 8, 18, 18, 8]
    }
  ];

  const statsCards = [
    { 
      title: 'Total Inflow', 
      amount: '₦120,000,000.00', 
      percentage: '2.5%', 
      color: '#4545FE',
      arrowColor: '#12B76A',
      percentageColor: '#12B76A',
      isPositive: true 
    },
    { 
      title: 'MRR', 
      amount: '₦50,000,000.00', 
      percentage: '2.5%', 
      color: '#12B76A',
      arrowColor: '#12B76A',
      percentageColor: '#12B76A',
      isPositive: true 
    },
    { 
      title: 'Commission Revenue', 
      amount: '₦200,000,000.00', 
      percentage: '0.5%', 
      color: '#13B8A6',
      arrowColor: '#13B8A6',
      percentageColor: '#13B8A6',
      isSmallText: true,
      isPositive: false 
    },
    { 
      title: 'GMV', 
      amount: '₦100,000,000.00', 
      percentage: '0.5%', 
      color: '#F04438',
      arrowColor: '#F04438',
      percentageColor: '#F04438',
      isPositive: false 
    },
  ];

  return (
    <div>
      <nav className={styles.nav}>
        <div className={styles.navItems}>
          {navItems.map((item) => (
            <div
              key={item.text}
              className={`${styles.navItem} ${activeItem === item.text ? styles.active : ''}`}
              onClick={() => setActiveItem(item.text)}
            >
              <img
                src={item.icon}
                alt={`${item.text} icon`}
                className={styles.icon}
                width={24}
                height={24}
              />
              <span className={styles.navText}>{item.text}</span>
            </div>
          ))}
        </div>

        <div className={styles.searchContainer}>
          <img
            src={searchIcon}
            alt="Search"
            className={styles.searchIcon}
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Search listings, users here..."
            className={styles.searchInput}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          {searchValue && (
            <button 
              className={styles.clearButton}
              onClick={() => setSearchValue('')}
            >
              ×
            </button>
          )}
        </div>
      </nav>

      <main className={styles.mainContent}>
        <h2 className={styles.welcomeText}>Welcome, Ahmed</h2>
        
        <div className={styles.cardsContainer}>
          <div className={styles.mainCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderTop}>
                <div className={styles.cardHeaderLeft}>
                  <h3>Sales Overview</h3>
                  <p>Showing overview Jan 2022 - Sep 2022</p>
                </div>
                <div className={styles.cardHeaderRight}>
                  <button className={styles.viewButton}>View Transactions</button>
                  <div className={styles.timeframeSelector}>
                    {timeframes.map((time) => (
                      <button
                        key={time}
                        className={`${styles.timeframeButton} ${activeTimeframe === time ? styles.activeTimeframe : ''}`}
                        onClick={() => setActiveTimeframe(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.mainCardContent}>
              <div className={styles.chartSection}>
                <button className={styles.arrowButton}>
                  <img src={arrowLeft} alt="Previous" width={16} height={16} />
                </button>
                
                <div className={styles.barChart}>
                  <ReactApexChart
                    options={chartOptions}
                    series={chartSeries}
                    type="bar"
                    height="100%"
                  />
                </div>

                <button className={styles.arrowButton}>
                  <img src={arrowRight} alt="Next" width={12} height={12} />
                </button>
              </div>

              <div className={styles.statsGrid}>
                {statsCards.map((stat) => (
                  <div key={stat.title} className={styles.statCard}>
                    <div className={styles.statAmount} style={{ color: stat.color }}>
                      {stat.amount}
                    </div>
                    <div className={styles.statFooter}>
                      <span className={`${styles.statTitle} ${stat.isSmallText ? styles.smallText : ''}`}>
                        {stat.title}
                      </span>
                      <div className={styles.percentageTag} style={{ color: stat.percentageColor }}>
                        <ArrowCircleLeftIcon 
                          className={`${styles.arrowIcon} ${stat.isPositive ? styles.rotateUp : styles.rotateDown}`}
                          sx={{ color: stat.arrowColor, fontSize: 16 }}
                        />
                        {stat.percentage}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.sideCards}>
            <div className={styles.overviewCard}>
              <div className={styles.overviewHeader}>
                <div className={styles.overviewTitle}>
                  <img src={houseIcon} alt="Listings" width={24} height={24} />
                  <h3>Listings Overview</h3>
                </div>
                <div className={styles.viewAll}>
                  <span>View all</span>
                  <NavigateNextIcon sx={{ color: '#4545FE', fontSize: 20 }} />
                </div>
              </div>
              <div className={styles.overviewStats}>
                <div className={styles.overviewStatItem}>
                  <div className={styles.statLabel}>
                    Total
                  </div>
                  <span className={styles.statValue}>1.8k</span>
                </div>
                <div className={styles.overviewStatItem}>
                  <div className={styles.statLabel}>Active</div>
                  <span className={styles.statValue}>80</span>
                </div>
                <div className={styles.overviewStatItem}>
                  <div className={styles.statLabel}>Archived</div>
                  <span className={styles.statValue}>1k</span>
                </div>
              </div>
            </div>

            <div className={styles.overviewCard}>
              <div className={styles.overviewHeader}>
                <div className={styles.overviewTitle}>
                  <img src={profileIcon} alt="Users" width={24} height={24} />
                  <h3>Users Overview</h3>
                </div>
                <div className={styles.viewAll}>
                  <span>View all</span>
                  <NavigateNextIcon sx={{ color: '#4545FE', fontSize: 20 }} />
                </div>
              </div>
              <div className={styles.overviewStats}>
                <div className={styles.overviewStatItem}>
                  <div className={styles.statLabel}>Total</div>
                  <span className={styles.statValue}>20.7k</span>
                </div>
                <div className={styles.overviewStatItem}>
                  <div className={styles.statLabel}>Riders</div>
                  <span className={styles.statValue}>8.5k</span>
                </div>
                <div className={styles.overviewStatItem}>
                  <div className={styles.statLabel}>Subscribers</div>
                  <span className={styles.statValue}>7.5k</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <PropertyListings />
      </main>
    </div>
  );
};

export default Dashboard; 