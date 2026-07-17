"use client";

import Link from 'next/link';
import { IoPlayCircleOutline } from 'react-icons/io5';
import styles from './page.module.css';

export default function SupportPage() {
  const guides = [
    {
      title: 'Suspension',
      desc: 'Set up your suspension correctly the first time. We test all the shocks so you can easily dial in the feel for the trail ahead.',
      img: '/images/landing/motor-close.png'
    },
    {
      title: 'Tire Pressure',
      desc: 'Find out the correct tire pressure for your weight and riding style. It is the cheapest and easiest performance upgrade.',
      img: '/images/landing/ebike-grass.png'
    },
    {
      title: 'Saddle Position',
      desc: 'Learn how to adjust saddle height and angle for maximum comfort and power output. Your knees will thank you later.',
      img: '/images/landing/hero-jump.png'
    },
    {
      title: 'Bars & Controls',
      desc: 'Cockpit setup is crucial. Get the angles of your levers and the roll of your bars dialed in for control on rough trails.',
      img: '/images/landing/hero-rider.png'
    },
    {
      title: 'Geometry & Flip Chips',
      desc: 'Many of our bikes feature adjustable geometry. Understand the difference between High and Low settings and when to use each.',
      img: '/images/landing/bronson-yellow.png'
    },
    {
      title: 'Adjustment Advice',
      desc: 'Looking to tweak things? Our guide helps you understand rebound, compression, and volume spacers so you can experiment with confidence.',
      img: '/images/landing/nomad-olive.png'
    },
    {
      title: 'E-Bikes',
      desc: 'E-bikes have unique needs when it comes to suspension and tire pressure due to the added weight and power.',
      img: '/images/landing/vala-lite-action.png'
    }
  ];

  return (
    <div className={styles.supportPage}>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url('/images/landing/rider-small.png')` }}>
        <div className={styles.heroOverlay} />
        <div className={`${styles.heroContent} container`}>
          <h1 className={styles.heroTitle}>BIKE<br/>SETUP</h1>
        </div>
      </section>

      {/* Intro */}
      <div className="container">
        <p className={styles.introText}>
          So you've got yourself a Santa Cruz or Juliana bicycle. Congratulations! To get the absolute best out of your new ride, dialing in your setup is the first step. From suspension setup to saddle height, this guide will show you the basics of bike setup.
        </p>
      </div>

      {/* Video Banner */}
      <section className={styles.mainVideoSection}>
        <div className={styles.videoCard} style={{ backgroundImage: `url('/images/landing/stigmata-lavender.png')` }}>
          <div className={styles.videoOverlay} />
          <div className={styles.videoContent}>
            <h2 className={styles.videoTitle}>Bike Setup 101</h2>
            <button className={styles.playBtn}><IoPlayCircleOutline size={24} /> Play Video</button>
          </div>
        </div>
      </section>

      {/* Setup Guides */}
      <section className={styles.guidesSection}>
        <h2 className={styles.sectionTitle}>SETUP GUIDES</h2>
        {guides.map((guide, idx) => (
          <div key={idx} className={styles.guideItem}>
            <div className={styles.guideImg} style={{ backgroundImage: `url(${guide.img})` }} />
            <div className={styles.guideInfo}>
              <h3 className={styles.guideTitle}>{guide.title}</h3>
              <p className={styles.guideDesc}>{guide.desc}</p>
              <button className={styles.guideBtn}>+ Read More</button>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom Cards */}
      <section className={styles.bottomCards}>
        <div className={styles.bCard} style={{ backgroundImage: `url('/images/landing/nomad-action.png')` }}>
          <div className={styles.bCardOverlay} />
          <div className={styles.bCardContent}>
            <h3>JOIN THE OWNERS CLUB</h3>
            <p>Register your bike.</p>
          </div>
        </div>
        <div className={styles.bCard} style={{ backgroundImage: `url('/images/landing/motor-close.png')` }}>
          <div className={styles.bCardOverlay} />
          <div className={styles.bCardContent}>
            <h3>DIAL IN YOUR SUSPENSION</h3>
            <p>Find your baseline.</p>
          </div>
        </div>
        <div className={styles.bCard} style={{ backgroundImage: `url('/images/landing/rider-small.png')` }}>
          <div className={styles.bCardOverlay} />
          <div className={styles.bCardContent}>
            <h3>MAINTAINING YOUR BIKE</h3>
            <p>Keep it running smooth.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
