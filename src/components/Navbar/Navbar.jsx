"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IoCartOutline, IoMenuOutline, IoCloseOutline, IoSearchOutline, IoPersonOutline, IoChevronForwardOutline } from 'react-icons/io5';
import { useCart } from '@/context/CartContext';
import { bikes } from '@/data/bikes';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeMegaCategory, setActiveMegaCategory] = useState('Downhill');
  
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

  // Close menus on page change
  useEffect(() => {
    setIsOpen(false);
    setIsMegaMenuOpen(false);
  }, [pathname]);

  // If scrolled, the background is white, so text should be black.
  // If mega menu is open, the background is white, so text must be black.
  const isDarkHeroPage = pathname === '/' || pathname === '/about' || pathname === '/support' || pathname === '/ebikes' || pathname === '/bikes';
  const isTextWhite = isDarkHeroPage && !scrolled && !isMegaMenuOpen;
  
  const hasPromo = pathname === '/';
  
  const headerClasses = [
    styles.header,
    scrolled ? styles.scrolled : '',
    (hasPromo && !scrolled) ? styles.headerWithPromo : '',
    isMegaMenuOpen ? styles.megaMenuOpen : '',
    isTextWhite ? styles.themeLightText : styles.themeDarkText
  ].filter(Boolean).join(' ');

  // Mega Menu Categories
  const megaCategories = ['Downhill', 'E-Bike', 'Enduro', 'Trail', 'XC', 'Gravel'];
  
  const categoryMap = {
    'Downhill': ['nomad', 'v10'],
    'E-Bike': ['heckler', 'bullit', 'vala', 'skitch'],
    'Enduro': ['megatower', 'nomad'],
    'Trail': ['bronson', '5010', 'tallboy'],
    'XC': ['blur', 'highball'],
    'Gravel': ['stigmata']
  };

  // Get bikes for active category
  const megaBikes = bikes.filter(b => 
    activeMegaCategory === 'All Bikes' || (categoryMap[activeMegaCategory] && categoryMap[activeMegaCategory].includes(b.slug))
  ).slice(0, 4);

  return (
    <>
      {hasPromo && !scrolled && (
        <div className={styles.promoBar}>
          <p>FREE SHIPPING - Shop Limited-Time Deals on All Electric Bicycles and Framesets through 9/24 at 11:59PM MST! <Link href="/bikes?category=E-Bike">SHOP EBIKE SALE</Link></p>
        </div>
      )}
      <header 
        className={headerClasses}
        onMouseLeave={() => setIsMegaMenuOpen(false)}
      >
      <div className={`${styles.container} container`}>
        
        {/* Left Section */}
        <div className={styles.leftSection}>
          <button 
            className={styles.hamburger} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <IoCloseOutline size={26} /> : <IoMenuOutline size={26} />}
          </button>
          
          <nav className={styles.navDesktop}>
            <div 
              className={styles.navItemWrapper}
              onMouseEnter={() => setIsMegaMenuOpen(true)}
            >
              <Link href="/bikes" className={styles.navLink}>Bikes</Link>
            </div>
            <Link href="/gear" className={styles.navLink}>Gear</Link>
            <Link href="/about" className={styles.navLink}>About</Link>
            <Link href="/support" className={styles.navLink}>Support</Link>
          </nav>
        </div>

        {/* Center Section (Logo) */}
        <div className={styles.centerSection}>
          <Link href="/" className={styles.logo} aria-label="Santa Cruz Home">
            <svg className={styles.logoSvg} viewBox="0 0 400 60" fill="currentColor">
              <text x="50%" y="45" textAnchor="middle" fontFamily="var(--font-heading)" fontSize="32" fontWeight="800" letterSpacing="0.1em">
                SANTA CRUZ
              </text>
            </svg>
          </Link>
        </div>

        {/* Right Section (Actions) */}
        <div className={styles.rightSection}>
          <div className={styles.actions}>
            <button className={`${styles.actionIcon} ${styles.hideMobile}`} aria-label="Account">
              <IoPersonOutline size={22} />
            </button>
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
          </div>
        </div>
      </div>

      {/* Mega Menu Dropdown */}
      <div className={`${styles.megaMenuContainer} ${isMegaMenuOpen ? styles.megaMenuVisible : ''}`}>
        <div className={`${styles.megaMenuInner} container`}>
          
          {/* Sidebar */}
          <div className={styles.megaSidebar}>
            <ul className={styles.megaCatList}>
              {megaCategories.map(cat => (
                <li key={cat} onMouseEnter={() => setActiveMegaCategory(cat)}>
                  <Link 
                    href={`/bikes?category=${cat}`} 
                    className={`${styles.megaCatLink} ${activeMegaCategory === cat ? styles.megaCatActive : ''}`}
                  >
                    {activeMegaCategory === cat && <IoChevronForwardOutline className={styles.megaCatIcon} />}
                    {cat}
                  </Link>
                </li>
              ))}
              <li onMouseEnter={() => setActiveMegaCategory('All Bikes')}>
                <Link 
                  href="/bikes" 
                  className={`${styles.megaCatLink} ${activeMegaCategory === 'All Bikes' ? styles.megaCatActive : ''}`}
                >
                  {activeMegaCategory === 'All Bikes' && <IoChevronForwardOutline className={styles.megaCatIcon} />}
                  All Bikes
                </Link>
              </li>
            </ul>

            <div className={styles.megaPromoCard}>
              <div className={styles.megaPromoOverlay} />
              <div className={styles.megaPromoContent}>
                <h4>Puzzled?</h4>
                <Link href="/bike-finder">Try the Bike Finder</Link>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className={styles.megaRightPanel}>
            <div className={styles.megaCategoryHeader}>
              <h2>{activeMegaCategory}</h2>
              <p>For World Cup or Wednesday night wins, and for heroic bike park laps, there's no alternative to a DH bike.</p>
              <Link href={`/bikes?category=${activeMegaCategory}`} className={styles.megaExploreLink}>
                <IoChevronForwardOutline className={styles.megaExploreIcon} />
                Explore {activeMegaCategory}
              </Link>
            </div>

            <div className={styles.megaBikeGrid}>
              {megaBikes.map(bike => (
                <Link href={`/bikes/${bike.slug}`} key={bike.id} className={styles.megaBikeCard}>
                  <div className={styles.megaBikeImgBox}>
                    <img src={bike.colors[0].image} alt={bike.name} />
                  </div>
                  <div className={styles.megaBikeInfo}>
                    <h3>{bike.name}</h3>
                    <span>{bike.travel} | {bike.wheelSize}</span>
                    <p>{bike.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav Links Overlay */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
        <nav className={styles.navMobile}>
          <Link href="/bikes" className={styles.mobileNavLink}>Bikes</Link>
          <Link href="/gear" className={styles.mobileNavLink}>Gear</Link>
          <Link href="/about" className={styles.mobileNavLink}>About</Link>
          <Link href="/support" className={styles.mobileNavLink}>Support</Link>
        </nav>
      </div>
    </header>
    </>
  );
}
