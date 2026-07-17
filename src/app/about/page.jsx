"use client";

import Link from 'next/link';
import Button from '@/components/Button/Button';
import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url('/images/landing/hero-jump.png')` }}>
        <div className={styles.heroOverlay} />
        <div className={`${styles.heroContent} container`}>
          <h1 className={styles.heroTitle}>QUALITY BICYCLES SINCE 1994</h1>
        </div>
      </section>

      {/* History Lesson */}
      <section className={`${styles.splitSection} container`}>
        <div className={styles.textContent}>
          <h2 className={styles.sectionTitle}>A HISTORY LESSON</h2>
          <p className={styles.sectionText}>
            Santa Cruz Bicycles was founded in a space the size of a single car garage in the Seabright Cannery, in Santa Cruz, California. Our first bike, the Tazmon, was a single pivot dual suspension bike that rattled established norms and helped define our then-ethos of "simply advanced."
          </p>
          <p className={styles.sectionText}>
            That bike was the cornerstone for a brand that was founded on the notion of doing things our own way in order to build the best. We have been pioneering new technology and pushing the envelope of mountain bike performance ever since.
          </p>
        </div>
        <div className={styles.imageContent}>
          <img src="/images/landing/ebike-grass.png" alt="Sunset Ocean view" />
        </div>
      </section>

      {/* Old Bike Image */}
      <section className={`${styles.splitSection} ${styles.splitSectionRev} container`}>
        <div className={styles.textContent}>
          <p className={styles.sectionText}>
            Today we manufacture a wide range of high-performance bicycles for true cycling enthusiasts. Made from either carbon fiber or aluminum, we cover everything from hardtails to 8.5" travel downhill machines.
          </p>
        </div>
        <div className={styles.imageContent}>
          <img src="/images/landing/stigmata-lavender.png" alt="First Santa Cruz Bicycle" />
        </div>
      </section>

      {/* Rider Support Banner */}
      <section className={styles.bannerSection} style={{ backgroundImage: `url('/images/landing/nomad-action.png')` }}>
        <div className={styles.bannerOverlay} />
        <div className={`${styles.bannerContent} container`}>
          <h2 className={styles.bannerTitle}>RIDER SUPPORT</h2>
          <p className={styles.bannerText}>
            We believe that bicycles are a force for good. We sponsor a wide range of athletes and ambassadors worldwide, but equally important is our commitment to trail building and advocacy organizations that create and maintain the places we all love to ride.
          </p>
        </div>
      </section>

      {/* Quality Product */}
      <section className={`${styles.splitSection} container`}>
        <div className={styles.textContent}>
          <h2 className={styles.sectionTitle}>QUALITY PRODUCT,<br/>QUALITY PROCESS.</h2>
          <p className={styles.sectionText}>
            We design, test, and build our bikes in Santa Cruz, California. By assembling our high-end bikes in-house, we can ensure tight quality control and offer a wider variety of custom builds to suit any rider.
          </p>
        </div>
        <div className={styles.imageContent}>
          <img src="/images/landing/rider-small.png" alt="Factory Worker" />
        </div>
      </section>

      {/* Join Us Banner */}
      <section className={styles.bannerSection} style={{ backgroundImage: `url('/images/landing/hero-rider.png')` }}>
        <div className={styles.bannerOverlay} />
        <div className={`${styles.bannerContent} container`}>
          <span className={styles.redLabel}>CAREERS</span>
          <h2 className={styles.bannerTitle}>JOIN US</h2>
          <p className={styles.bannerText}>
            We are always looking for passionate people to join our crew. If you love bikes and want to work in an environment where we take our work seriously, but not ourselves, check out our current openings.
          </p>
          <Link href="#careers" className={styles.exploreLink}>Explore Careers</Link>
        </div>
      </section>

      {/* Reserve Wheels */}
      <section className={`${styles.gridSection} container`}>
        <div className={styles.gridContent}>
          <span className={styles.redLabel}>RESERVE</span>
          <h2 className={styles.sectionTitle}>RESERVE WHEELS</h2>
          <p className={styles.sectionText}>
            In 2017, we launched Reserve carbon wheels. Initially designed to match the strength and reliability of our mountain bikes, Reserve now offers a full line of gravel and road wheels built with the same lifetime warranty.
          </p>
          <Link href="#reserve" className={styles.exploreLink}>Learn More</Link>
        </div>
        <div className={styles.imageGrid}>
          <img src="/images/landing/motor-close.png" alt="Reserve factory 1" />
          <img src="/images/landing/ebike-grass.png" alt="Reserve factory 2" />
          <img src="/images/landing/vala-lite-action.png" alt="Reserve factory 3" />
          <img src="/images/landing/hero-jump.png" alt="Reserve factory 4" />
        </div>
      </section>
    </div>
  );
}
