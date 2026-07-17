"use client";

import { useState } from 'react';
import Link from 'next/link';
import { IoLogoInstagram, IoLogoYoutube, IoLogoFacebook, IoLogoTwitter } from 'react-icons/io5';
import { toast } from 'react-toastify';
import Button from '../Button/Button';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    toast.success("📧 Thank you for subscribing to Santa Cruz news!", {
      position: "bottom-right",
      autoClose: 3000,
      theme: "dark",
    });
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        {/* Top Section */}
        <div className={styles.topSection}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <h2 className={styles.brandLogo}>SANTA CRUZ</h2>
            <p className={styles.brandDesc}>
              Building the best bikes in the world since 1994 from our factory in Santa Cruz, California. No-nonsense, quality engineering.
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <IoLogoInstagram size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <IoLogoYoutube size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <IoLogoFacebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <IoLogoTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Bikes</h4>
            <ul>
              <li><Link href="/bikes">All Bikes</Link></li>
              <li><Link href="/bikes?category=Mountain">Mountain Bikes</Link></li>
              <li><Link href="/bikes?category=Gravel">Gravel Bikes</Link></li>
              <li><Link href="/bikes?category=E-Bike">Electric Bikes</Link></li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Support</h4>
            <ul>
              <li><a href="#register">Register Bike</a></li>
              <li><a href="#warranty">Lifetime Warranty</a></li>
              <li><a href="#manuals">Manuals & Setup</a></li>
              <li><a href="#contact">Contact Support</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className={styles.newsletterCol}>
            <h4 className={styles.colTitle}>Stay Connected</h4>
            <p className={styles.newsletterText}>
              Sign up to receive product updates, team news, and technical articles from Santa Cruz.
            </p>
            <form onSubmit={handleSubscribe} className={styles.form}>
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
              />
              <Button type="submit" variant="primary" size="sm" className={styles.subscribeBtn}>
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={styles.bottomSection}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Santa Cruz Bicycles. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <a href="#privacy">Privacy Policy</a>
            <span className={styles.divider}>|</span>
            <a href="#terms">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
