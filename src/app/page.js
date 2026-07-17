"use client";

import { useState } from 'react';
import Link from 'next/link';
import { IoChevronForwardOutline, IoChevronBackOutline } from 'react-icons/io5';
import { toast } from 'react-toastify';
import { bikes } from '@/data/bikes';
import Button from '@/components/Button/Button';
import styles from './page.module.css';

export default function Home() {
  // States for interactive sliders
  const [activeHecklerColor, setActiveHecklerColor] = useState(0); 
  const [activeHeritageBike, setActiveHeritageBike] = useState(0);
  const [digginOffset, setDigginOffset] = useState(0);
  const [cookieConsent, setCookieConsent] = useState(true);

  // Footer Newsletter Form States
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: 'United States',
    agree: false
  });

  const handleSubscribeForm = (e) => {
    e.preventDefault();
    if (!formData.agree) {
      toast.error("Please agree to the privacy policy terms to subscribe.", { theme: "dark" });
      return;
    }
    toast.success(`📧 Thank you, ${formData.firstName}! You have subscribed.`, {
      autoClose: 3000,
      theme: "dark"
    });
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      country: 'United States',
      agree: false
    });
  };

  // Slices for carousels
  const heritageBikes = [
    { name: "VALA LITE", tag: "The ultimate lightweight trail e-bike.", bg: "/images/landing/vala-lite-action.png" },
    { name: "NOMAD", tag: "170mm travel. Send comfort packing.", bg: "/images/landing/nomad-action.png" },
    { name: "TALLBOY", tag: "120mm travel. The downhill racer's XC bike.", bg: "/images/landing/hero-jump.png" }
  ];

  const handleNextDiggin = () => {
    setDigginOffset((prev) => (prev <= -33.33 ? 0 : -33.33));
  };

  const handlePrevDiggin = () => {
    setDigginOffset((prev) => (prev >= 0 ? -33.33 : 0));
  };

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url('/images/landing/hero-jump.png')` }}>
        <div className={styles.heroOverlay} />
        <div className={`${styles.heroContent} container`}>
          <h1 className={styles.heroTitle}>WHEN GRAVITY<br />CALLS</h1>
          <div className={styles.heroActions}>
            <Button href="/bikes" variant="outline" size="lg" className={styles.heroBtn}>
              V10 DOWNHILL BIKE
            </Button>
          </div>
        </div>
      </section>

      {/* Section 1: POWER UP, SHRED DOWN */}
      <section className={`${styles.powerSection} container`}>
        <div className={styles.powerLeft}>
          <span className={styles.redLabel}>HECKLER TRANSMISSION</span>
          <h2 className={styles.columnTitle}>POWER UP, SHRED<br/>DOWN</h2>
          <p className={styles.columnText}>
            If you want a longer ride, bigger jumps, or to simply ride more laps on your local trails, the Heckler is the answer. Powered by the high-performance Shimano EP8 motor and massive 720Wh battery, it takes your riding to new dimensions.
          </p>
          <Button href="/bikes/heckler" variant="outline" size="md" className={styles.columnBtn}>
            EXPLORE
          </Button>

          {/* Sub image action shot */}
          <div className={styles.actionShotContainer}>
            <img 
              src="/images/landing/rider-small.png" 
              alt="Santa Cruz Heckler Action Ride" 
              className={styles.actionShotImg}
            />
          </div>
        </div>

        <div className={styles.powerRight}>
          <div 
            className={styles.bikeSlideImage}
            style={{ backgroundImage: `url('/images/landing/ebike-grass.png')` }}
          />
          <div className={styles.sliderControls}>
            <button className={`${styles.slideArrow} ${activeHecklerColor === 0 ? styles.activeArrow : ''}`} onClick={() => setActiveHecklerColor(0)}>Crimson</button>
            <button className={`${styles.slideArrow} ${activeHecklerColor === 1 ? styles.activeArrow : ''}`} onClick={() => setActiveHecklerColor(1)}>Slate</button>
          </div>
        </div>
      </section>

      {/* Section 2: WATTS STOPPING YOU */}
      <section className={styles.wattsSection}>
        <div className={`${styles.wattsContainer} container`}>
          <div className={styles.wattsLeft}>
            <div 
              className={styles.motorCloseImg}
              style={{ backgroundImage: `url('/images/landing/motor-close.png')` }}
            />
          </div>

          <div className={styles.wattsRight}>
            <span className={styles.redLabel}>SHIMANO EP8</span>
            <h2 className={styles.columnTitle}>WATTS STOPPING<br/>YOU?</h2>
            <p className={styles.columnText}>
              The Shimano EP8 drive unit provides 85Nm of torque in a lightweight, compact package. Paired with our custom battery layouts, it offers a natural ride feel, seamless power output, and the reliability you expect from Santa Cruz.
            </p>
            <Button href="#technology" variant="outline" size="md" className={styles.columnBtn}>
              LEARN MORE
            </Button>
          </div>
        </div>
      </section>

      {/* Section 3: QUALITY BICYCLES SINCE 1994 */}
      <section className={`${styles.qualitySection} container`}>
        <div className={styles.qualityLeft}>
          <h2 className={styles.qualityTitle}>QUALITY<br />BICYCLES<br />SINCE 1994</h2>
          <p className={styles.qualityText}>
            We design, build, and test our bikes in our factory in Santa Cruz, California. No gimmicks, no nonsense—just highly refined suspension configurations, robust carbon layups, and a lifetime warranty to back it up.
          </p>
          <Button href="#stories" variant="outline" size="md" className={styles.columnBtn}>
            LEARN MORE
          </Button>
        </div>

        <div className={styles.qualityRight}>
          <div className={styles.heritageCarousel}>
            {heritageBikes.map((h, i) => (
              <div 
                key={h.name}
                className={styles.heritageCard}
                style={{ backgroundImage: `url(${h.bg})` }}
              >
                <div className={styles.heritageCardOverlay} />
                <div className={styles.heritageCardText}>
                  <h3>{h.name}</h3>
                  <p>{h.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Dual Promo Cards Grid */}
      <section className={`${styles.dualSection} container`}>
        <div className={styles.promoCard} style={{ backgroundImage: `url('/images/landing/rider-small.png')` }}>
          <div className={styles.promoCardOverlay} />
          <div className={styles.promoCardContent}>
            <span className={styles.redBadge}>NEW BIKE</span>
            <h3>EBIKE</h3>
            <p>Our new lightweight e-bike is here to change the way you ride.</p>
            <Link href="/bikes?category=E-Bike" className={styles.promoCta}>LEARN MORE <IoChevronForwardOutline /></Link>
          </div>
        </div>

        <div className={styles.promoCard} style={{ backgroundImage: `url('/images/landing/motor-close.png')` }}>
          <div className={styles.promoCardOverlay} />
          <div className={styles.promoCardContent}>
            <span className={styles.redBadge}>VPP TECH</span>
            <h3>SWEAT THE DETAILS</h3>
            <p>We look at every pivot, link, and bearing to optimize kinematics and stiffness.</p>
            <a href="#technology" className={styles.promoCta}>LEARN MORE <IoChevronForwardOutline /></a>
          </div>
        </div>
      </section>

      {/* Section 5: WHAT WE'RE DIGGIN' */}
      <section className={styles.digginSection}>
        <div className="container">
          <div className={styles.digginHeader}>
            <h2>WHAT WE'RE DIGGIN'</h2>
            <div className={styles.digginArrows}>
              <button onClick={handlePrevDiggin} className={styles.arrowBtn} aria-label="Previous"><IoChevronBackOutline /></button>
              <button onClick={handleNextDiggin} className={styles.arrowBtn} aria-label="Next"><IoChevronForwardOutline /></button>
            </div>
          </div>

          <div className={styles.digginViewport}>
            <div 
              className={styles.digginSlider}
              style={{ transform: `translateX(${digginOffset}%)` }}
            >
              {bikes.slice(0, 6).map((bike) => {
                const color = bike.colors[0];
                return (
                  <div key={bike.id} className={styles.digginCard}>
                    <Link href={`/bikes/${bike.slug}`} className={styles.digginCardImg}>
                      <img src={color.image} alt={bike.name} className={styles.dCardImg} />
                    </Link>
                    <div className={styles.digginCardInfo}>
                      <span className={styles.dCardCat}>{bike.category}</span>
                      <h4 className={styles.dCardName}>{bike.name}</h4>
                      <p className={styles.dCardDesc}>{bike.tagline}</p>
                      <div className={styles.dCardFooter}>
                        <span className={styles.dCardPrice}>${bike.basePrice.toLocaleString()}</span>
                        <Link href={`/bikes/${bike.slug}`} className={styles.dCardLink}>VIEW BIKE <IoChevronForwardOutline /></Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Form Custom Section */}
      <section className={styles.newsletterFooter}>
        <div className={`${styles.newsletterContainer} container`}>
          <div className={styles.nLeft}>
            <h3 className={styles.nTitle}>SANTA CRUZ</h3>
            <p className={styles.nDesc}>
              Get the latest news, bike launches, and rider stories delivered directly to your inbox.
            </p>
            <form onSubmit={handleSubscribeForm} className={styles.nForm}>
              <div className={styles.nRow}>
                <input 
                  type="text" 
                  placeholder="First Name *" 
                  required 
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className={styles.nInput}
                />
                <input 
                  type="text" 
                  placeholder="Last Name *" 
                  required 
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className={styles.nInput}
                />
              </div>
              <input 
                type="email" 
                placeholder="Email *" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={styles.nInput}
              />
              <select 
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className={styles.nSelect}
              >
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="Australia">Australia</option>
              </select>

              <label className={styles.nCheckboxLabel}>
                <input 
                  type="checkbox" 
                  checked={formData.agree}
                  onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
                  required
                />
                <span>I agree to receive communications from Santa Cruz Bicycles according to the Privacy Policy.</span>
              </label>

              <button type="submit" className={styles.nSubmitBtn}>SUBMIT</button>
            </form>
          </div>

          <div className={styles.nRight}>
            <div className={styles.nLinksCol}>
              <h4>Support</h4>
              <a href="#warranty">Warranty</a>
              <a href="#tech">Tech Support</a>
              <a href="#archive">Bike Archive</a>
              <a href="#dealer">Dealer Registration</a>
            </div>
            <div className={styles.nLinksCol}>
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#careers">Careers</a>
              <a href="#factory">Factory Tour</a>
              <a href="#eco">Sustainability</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
