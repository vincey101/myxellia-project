import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import styles from './PropertyListings.module.css';
import building1 from '../../assets/images/building1.jpg';
import building2 from '../../assets/images/building2.png';
import building3 from '../../assets/images/building3.png';
import supportIcon from '../../assets/support.svg';

const PropertyListings = () => {
  const carouselSettings = {
    showArrows: false,
    showStatus: false,
    showThumbs: false,
    infiniteLoop: true,
    autoPlay: false,
    showIndicators: true,
    className: styles.carousel
  };


  // Array of 5 slides for watched listing, starting with building3
  const watchedSlides = [
    building2,
    building1,
    building2,
    building3,
    building1
  ];

  // Array of 5 slides for hottest listing, starting with building3
  const hottestSlides = [
    building3,
    building1,
    building2,
    building3,
    building1
  ];

  return (
    <div className={styles.listingsContainer}>
      <div className={styles.mainListings}>
        {/* Most Clicked - 2 slides */}
        <div className={styles.listingCard}>
          <Carousel {...carouselSettings}>
            <div className={styles.slideWrapper}>
              <div 
                className={styles.slideImage}
                style={{ backgroundImage: `url(${building1})` }}
              />
              <div className={styles.slideContent}>
                <span className={styles.tag}>MOST CLICKED</span>
                <h3>Urban Prime Plaza Premiere</h3>
              </div>
            </div>
            <div className={styles.slideWrapper}>
              <div 
                className={styles.slideImage}
                style={{ backgroundImage: `url(${building2})` }}
              />
              <div className={styles.slideContent}>
                <span className={styles.tag}>MOST CLICKED</span>
                <h3>Urban Prime Plaza Premiere</h3>
              </div>
            </div>
          </Carousel>
        </div>

        {/* Most Watchlisted - 5 slides */}
        <div className={styles.listingCard}>
          <Carousel {...carouselSettings}>
            {watchedSlides.map((image, index) => (
              <div key={index} className={styles.slideWrapper}>
                <div 
                  className={styles.slideImage}
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div className={styles.slideContent}>
                  <span className={styles.tag}>MOST WATCHLISTED</span>
                  <h3>Urban Prime Plaza Premiere</h3>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      {/* Hottest Listing - 5 slides */}
      <div className={styles.sideListings}>
        <div className={styles.listingCard}>
          <Carousel {...carouselSettings}>
            {hottestSlides.map((image, index) => (
              <div key={index} className={styles.slideWrapper}>
                <img 
                  src={supportIcon} 
                  alt="Support" 
                  className={styles.supportIcon}
                />
                <div 
                  className={styles.slideImage}
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div className={styles.slideContent}>
                  <span className={styles.tag}>HOTTEST LISTING</span>
                  <h3>Urban Prime Plaza Premiere</h3>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default PropertyListings; 