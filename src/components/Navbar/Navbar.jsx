"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IoCartOutline, IoMenuOutline, IoCloseOutline, IoSearchOutline } from 'react-icons/io5';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.container} container`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="Santa Cruz Home">
          <svg className={styles.logoSvg} viewBox="0 0 400 60" fill="currentColor">
            <text x="0" y="45" fontFamily="var(--font-heading)" fontSize="32" fontWeight="800" letterSpacing="0.1em">
              SANTA CRUZ
            </text>
          </svg>
        </Link>

        {/* Desktop Nav Links */}
        <nav className={styles.navDesktop}>
          <Link href="/bikes" className={`${styles.navLink} ${pathname === '/bikes' ? styles.active : ''}`}>
            Bikes
          </Link>
          <a href="#technology" className={styles.navLink}>
            Technology
          </a>
          <a href="#stories" className={styles.navLink}>
            Stories
          </a>
          <a href="#dealers" className={styles.navLink}>
            Dealers
          </a>
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.actionIcon} aria-label="Search">
            <IoSearchOutline size={22} />
          </button>
          
          <button 
            className={styles.actionIcon} 
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
          >
            <IoCartOutline size={22} />
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </button>

          <button 
            className={styles.hamburger} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <IoCloseOutline size={26} /> : <IoMenuOutline size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Links Overlay */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
        <nav className={styles.navMobile}>
          <Link href="/bikes" className={styles.mobileNavLink}>
            Bikes
          </Link>
          <a href="#technology" className={styles.mobileNavLink}>
            Technology
          </a>
          <a href="#stories" className={styles.mobileNavLink}>
            Stories
          </a>
          <a href="#dealers" className={styles.mobileNavLink}>
            Dealers
          </a>
        </nav>
      </div>
    </header>
  );
}
