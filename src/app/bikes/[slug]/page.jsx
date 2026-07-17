"use client";

import { use, useState } from 'react';
import Link from 'next/link';
import { IoCartOutline, IoCheckmarkOutline, IoLocationOutline, IoShieldCheckmarkOutline, IoCardOutline, IoBicycleOutline } from 'react-icons/io5';
import { toast } from 'react-toastify';
import { bikes } from '@/data/bikes';
import { useCart } from '@/context/CartContext';
import SizingModal from '@/components/SizingModal/SizingModal';
import styles from './page.module.css';

export default function BikeDetailPage({ params }) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const bike = bikes.find((b) => b.slug === slug);

  if (!bike) {
    return (
      <div className={`${styles.detailPage} container`} style={{ padding: '10rem 2rem', textAlign: 'center' }}>
        <h2>Bike Not Found</h2>
        <Link href="/bikes" style={{ color: 'var(--accent-red)', textDecoration: 'underline', marginTop: '1rem', display: 'inline-block' }}>
          Back to All Bikes
        </Link>
      </div>
    );
  }

  // Selected Option States
  const [selectedColor, setSelectedColor] = useState(bike.colors[0]);
  const [selectedSize, setSelectedSize] = useState(bike.sizes[1] || bike.sizes[0]);
  const [selectedKit, setSelectedKit] = useState(bike.kits[0]);
  const [isSizingModalOpen, setIsSizingModalOpen] = useState(false);
  
  const { addToCart } = useCart();

  const finalPrice = bike.basePrice + selectedKit.priceOffset;

  const handleAddToCart = () => {
    const cartItem = {
      id: bike.id,
      name: bike.name,
      price: finalPrice,
      color: selectedColor,
      size: selectedSize,
      kit: selectedKit,
      quantity: 1
    };

    addToCart(cartItem);
    toast.success(`🛒 Added ${bike.name} to cart!`, { theme: "dark" });
  };

  // Mock data for Standout Features
  const features = [
    { title: `Carbon ${bike.frameMaterial.includes('CC') ? 'CC' : 'C'} Frame`, img: '/images/landing/motor-close.png' },
    { title: 'Proportional Chainstays', img: '/images/landing/ebike-grass.png' },
    { title: 'VPP™ Suspension', img: '/images/landing/heckler-grass.png' }
  ];

  // Other builds in the same category
  const otherBuilds = bikes.filter(b => b.category === bike.category && b.id !== bike.id).slice(0, 4);

  // Split travel string for stats display
  const travelParts = bike.travel.split(' / ');
  const rearTravel = travelParts[0] ? travelParts[0].replace(/[^0-9]/g, '') : '150';
  const frontTravel = travelParts[1] ? travelParts[1].replace(/[^0-9]/g, '') : rearTravel;

  return (
    <div className={styles.detailPage}>
      {/* Hero Section */}
      <section className={`${styles.heroSection} container`}>
        <div className={styles.heroImageCol}>
          <img src={selectedColor.image} alt={bike.name} className={styles.heroMainImage} />
        </div>
        
        <div className={styles.heroConfigCol}>
          <div className={styles.breadcrumb}>
            <Link href="/">Bikes</Link> <span>/</span> 
            <Link href={`/bikes?category=${bike.category}`}>{bike.category}</Link> <span>/</span> 
            {bike.name}
          </div>

          <h1 className={styles.bikeTitle}>{bike.name} {selectedKit.name.split('/')[0].trim()}</h1>
          <p className={styles.bikeSubtitle}>${finalPrice.toLocaleString()} USD</p>

          <ul className={styles.keySpecsList}>
            <li>{bike.frameMaterial} Frame</li>
            <li>{bike.travel} Travel</li>
            <li>{bike.wheelSize} Wheels</li>
            <li>VPP™ Suspension Kinematics</li>
          </ul>

          <div className={styles.optionSection}>
            <span className={styles.optionLabel}>Frame Color: <span>{selectedColor.name}</span></span>
            <div className={styles.colorGroup}>
              {bike.colors.map((color) => (
                <button
                  key={color.name}
                  className={`${styles.colorBtn} ${selectedColor.name === color.name ? styles.colorBtnActive : ''}`}
                  onClick={() => setSelectedColor(color)}
                  style={{ '--color-hex': color.hex }}
                  title={color.name}
                >
                  {selectedColor.name === color.name && <IoCheckmarkOutline size={16} />}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.optionSection}>
            <span className={styles.optionLabel}>Size: <span>{selectedSize}</span></span>
            <div className={styles.sizeGroup}>
              {bike.sizes.map((size) => (
                <button
                  key={size}
                  className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <button 
              className={styles.sizeGuideBtn} 
              onClick={() => setIsSizingModalOpen(true)}
              style={{ background: 'none', border: 'none', color: '#111', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600', marginTop: '-1rem', display: 'block', marginBottom: '2rem' }}
            >
              Size Guide
            </button>
          </div>

          <div className={styles.actionGroup}>
            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className={styles.findStoreBtn}>
              <IoLocationOutline size={18} /> Find in Store
            </button>
          </div>

          <ul className={styles.trustList}>
            <li><IoShieldCheckmarkOutline size={16} /> Lifetime Warranty on Frame & Reserve Wheels</li>
            <li><IoCardOutline size={16} /> Flexible Financing Available</li>
            <li><IoBicycleOutline size={16} /> Free Shipping & Assembly on Complete Bikes</li>
          </ul>
        </div>
      </section>

      {/* Specs Tables (Moved to 2nd Section) */}
      <section id="specs" className={styles.specsSection}>
        <div className={`${styles.specsContainer} container`}>
          <div className={styles.specsCol} style={{ flex: '1 1 100%' }}>
            <h3 className={styles.sectionHeading}>Specifications</h3>
            <div className={styles.tableWrapper}>
              <table className={styles.specsTable}>
                <tbody>
                  <tr><td>Frame</td><td>{bike.specs.frame}</td></tr>
                  <tr><td>Travel</td><td>{bike.travel}</td></tr>
                  <tr><td>Fork</td><td>{selectedKit.fork}</td></tr>
                  {selectedKit.shock !== "None" && (
                    <tr><td>Rear Shock</td><td>{selectedKit.shock}</td></tr>
                  )}
                  {bike.specs.motor && (
                    <tr><td>Drive Unit</td><td>{bike.specs.motor}</td></tr>
                  )}
                  {bike.specs.battery && (
                    <tr><td>Battery</td><td>{bike.specs.battery}</td></tr>
                  )}
                  <tr><td>Drivetrain</td><td>{selectedKit.drivetrain}</td></tr>
                  <tr><td>Brakes</td><td>{selectedKit.brakes}</td></tr>
                  <tr><td>Rims/Hubs</td><td>{selectedKit.wheels}</td></tr>
                  <tr><td>Handlebars</td><td>{bike.specs.handlebars}</td></tr>
                  <tr><td>Stem</td><td>{bike.specs.stem}</td></tr>
                  <tr><td>Seatpost</td><td>{bike.specs.seatpost}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* At A Glance */}
      <section className={styles.atAGlance}>
        <div className={styles.splitWheels}>
          <div className={styles.wheelHalf}>
            <img src={selectedColor.image} alt="Rear Wheel" className={`${styles.wheelImg} ${styles.wheelLeft}`} />
          </div>
          <div className={styles.wheelHalf}>
            <img src={selectedColor.image} alt="Front Wheel" className={`${styles.wheelImg} ${styles.wheelRight}`} />
          </div>
        </div>

        <div className={`${styles.statsRow} container`}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Material</span>
            <span className={styles.statValue}>{bike.frameMaterial.includes('CC') ? 'CC' : 'C'}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Front Travel</span>
            <span className={styles.statValue}>{frontTravel}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Rear Travel</span>
            <span className={styles.statValue}>{rearTravel}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Wheels</span>
            <span className={styles.statValue}>{bike.wheelSize.includes('MX') ? 'MX' : '29"'}</span>
          </div>
        </div>

        <p className={`${styles.statDesc} container`}>{bike.description}</p>
      </section>

      {/* Standout Features */}
      <section className={styles.standoutSection}>
        <div className="container">
          <h2 className={styles.sectionTitleDark}>STANDOUT FEATURES</h2>
          <p className={styles.sectionSubDark}>Engineered for pure performance.</p>
          <div className={styles.featureGrid}>
            {features.map(feat => (
              <div key={feat.title} className={styles.featureCard}>
                <img src={feat.img} alt={feat.title} className={styles.featureImg} />
                <div className={styles.featureText}>
                  <h4>{feat.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dig Deep */}
      <section className={styles.digDeepSection}>
        <div className="container">
          <h2 className={styles.sectionTitleLight}>DIG DEEP</h2>
          <p className={styles.sectionSubLight}>Everything you need to know about the {bike.name}.</p>
          <div className={styles.digDeepGrid}>
            <a href="#specs" className={styles.digDeepCard} style={{ backgroundImage: `url('/images/landing/vala-lite-card.png')` }}>
              <div className={styles.digDeepContent}>
                <h3>BUILD KIT & SPECS</h3>
                <span>View Details &gt;</span>
              </div>
            </a>
            <a href="#geometry" className={styles.digDeepCard} style={{ backgroundImage: `url('/images/landing/motor-close.png')` }}>
              <div className={styles.digDeepContent}>
                <h3>GEOMETRY & SIZING</h3>
                <span>View Details &gt;</span>
              </div>
            </a>
            <a href="#support" className={styles.digDeepCard} style={{ backgroundImage: `url('/images/landing/ebike-motor-close.png')` }}>
              <div className={styles.digDeepContent}>
                <h3>SETUP & SUPPORT</h3>
                <span>View Details &gt;</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Cinematic Action Shot */}
      <section className={styles.actionShotSection}>
        <img src="/images/landing/hero-jump.png" alt="Rider jumping" className={styles.actionShotImg} />
      </section>

      {/* Other Builds */}
      {otherBuilds.length > 0 && (
        <section className={styles.otherBuildsSection}>
          <div className="container">
            <h2 className={styles.sectionTitleLight}>OTHER BUILDS</h2>
            <div className={styles.otherBuildsGrid}>
              {otherBuilds.map(b => (
                <Link href={`/bikes/${b.slug}`} key={b.id} className={styles.otherBikeCard}>
                  <div className={styles.otherBikeImgContainer}>
                    <img src={b.colors[0].image} alt={b.name} className={styles.otherBikeImg} />
                  </div>
                  <div className={styles.otherBikeInfo}>
                    <span className={styles.oBikeName}>{b.name}</span>
                    <span className={styles.oBikePrice}>From ${b.basePrice.toLocaleString()}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SizingModal 
        isOpen={isSizingModalOpen} 
        onClose={() => setIsSizingModalOpen(false)} 
        bike={bike}
      />
    </div>
  );
}
