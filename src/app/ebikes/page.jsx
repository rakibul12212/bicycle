"use client";

import Link from 'next/link';
import { IoChevronForwardOutline, IoChevronBackOutline } from 'react-icons/io5';
import Button from '@/components/Button/Button';
import styles from './page.module.css';

export default function EbikesPage() {
  const ebikeLineup = [
    {
      id: 'skitch',
      name: 'SKITCH',
      travel: '130mm | 29"',
      desc: 'Our lightweight e-bike is here to change the way you ride.',
      img: '/images/landing/stigmata-lavender.png', // placeholder
      slug: 'skitch'
    },
    {
      id: 'bullit',
      name: 'BULLIT',
      travel: '170mm | MX',
      desc: 'A downhill bike with a built-in chairlift.',
      img: '/images/landing/nomad-olive.png', // placeholder
      slug: 'bullit'
    },
    {
      id: 'vala',
      name: 'VALA',
      travel: '150mm | 29"',
      desc: 'The ultimate lightweight trail e-bike.',
      img: '/images/landing/bronson-yellow.png', // placeholder
      slug: 'vala'
    },
    {
      id: 'heckler-sl',
      name: 'HECKLER SL',
      travel: '150mm | MX',
      desc: 'Power up, shred down with Shimano EP8.',
      img: '/images/landing/ebike-grass.png', // placeholder
      slug: 'heckler'
    }
  ];

  return (
    <div className={styles.ebikesPage}>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url('/images/landing/ebike-grass.png')` }}>
        <div className={styles.heroOverlay} />
        <div className={`${styles.heroContent} container`}>
          <h1 className={styles.heroTitle}>EBIKES</h1>
          <Button href="#video" variant="outline" size="lg" className={styles.heroBtn}>
            WATCH VIDEO
          </Button>
        </div>
      </section>

      {/* Intro Text */}
      <div className="container">
        <p className={styles.introText}>
          With an e-bike that brings the trail to you, it's time to send your map of possibilities.
        </p>
      </div>

      {/* Boost Section */}
      <section className={`${styles.boostSection} container`}>
        <div className={styles.boostLeft}>
          <img 
            src="/images/landing/nomad-action.png" 
            alt="Rider kicking up dust" 
            className={styles.largeImage} 
          />
        </div>
        <div className={styles.boostRight}>
          <div>
            <span className={styles.redLabel}>FULL POWER</span>
            <h2 className={styles.boostTitle}>GIVE ME THE BOOST</h2>
            <p className={styles.boostText}>
              Some bikes are built for big sends and spending all day dragging up gruelling climbs to find untracked descents. 
              Others are created to blur the line between a traditional pedal bike and a full-power e-bike. Whatever your style, there is a Santa Cruz e-bike for you.
            </p>
          </div>
          <img 
            src="/images/landing/rider-small.png" 
            alt="Commuting rider" 
            className={styles.smallImage} 
          />
        </div>
      </section>

      {/* EBIKE LINEUP */}
      <section className={`${styles.lineupSection} container`}>
        <h2 className={styles.lineupTitle}>EBIKE LINEUP</h2>
        <div className={styles.bikeGrid}>
          {ebikeLineup.map(bike => (
            <div key={bike.id} className={styles.bikeCard}>
              <img src={bike.img} alt={bike.name} className={styles.bikeImage} />
              <div className={styles.bikeInfo}>
                <span className={styles.bikeTravel}>{bike.travel}</span>
                <h3 className={styles.bikeName}>{bike.name}</h3>
                <p className={styles.bikeDesc}>{bike.desc}</p>
                <Link href={`/bikes/${bike.slug}`} className={styles.bikeLink}>
                  Explore {bike.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Action Carousel */}
      <section className={styles.actionCarousel} style={{ backgroundImage: `url('/images/landing/hero-rider.png')` }}>
        <button className={styles.arrowBtn} aria-label="Previous">
          <IoChevronBackOutline size={20} color="#000" />
        </button>
        <button className={styles.arrowBtn} aria-label="Next">
          <IoChevronForwardOutline size={20} color="#000" />
        </button>
      </section>
    </div>
  );
}
