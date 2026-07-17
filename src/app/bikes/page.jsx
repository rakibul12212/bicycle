"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { IoFilterOutline, IoCloseOutline } from 'react-icons/io5';
import { bikes } from '@/data/bikes';
import Button from '@/components/Button/Button';
import styles from './page.module.css';

function BikesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read search params
  const categoryParam = searchParams.get('category');

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [selectedWheel, setSelectedWheel] = useState('All');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync category param change
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory('All');
    }
  }, [categoryParam]);

  // Update URL search query
  const updateCategoryParam = (category) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(window.location.search);
    if (category === 'All') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    router.push(`/bikes?${params.toString()}`);
  };

  // Filter Logic
  const filteredBikes = bikes.filter((bike) => {
    const matchesCategory = selectedCategory === 'All' || bike.category === selectedCategory;
    
    // Check if frame material is available in kits or bike details
    const matchesMaterial =
      selectedMaterial === 'All' ||
      bike.frameMaterial.includes(selectedMaterial);

    const matchesWheel =
      selectedWheel === 'All' ||
      bike.wheelSize.includes(selectedWheel);

    return matchesCategory && matchesMaterial && matchesWheel;
  });

  const clearFilters = () => {
    setSelectedMaterial('All');
    setSelectedWheel('All');
    updateCategoryParam('All');
  };

  return (
    <div className={styles.bikesPage}>
      {/* Banner */}
      <section className={styles.banner}>
        <div className={styles.bannerOverlay} />
        <div className={`${styles.bannerContent} container`}>
          <h1 className={styles.bannerTitle}>Bikes</h1>
          <p className={styles.bannerDesc}>
            From local trails to the Enduro World Series, find the machine that suits your style.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className={`${styles.mainContent} container`}>
        {/* Mobile Filters Toggle */}
        <button
          className={styles.mobileFilterToggle}
          onClick={() => setIsMobileFiltersOpen(true)}
        >
          <IoFilterOutline size={18} /> Filters
        </button>

        {/* Sidebar Filters */}
        <aside className={`${styles.sidebar} ${isMobileFiltersOpen ? styles.sidebarOpen : ''}`}>
          <div className={styles.sidebarHeader}>
            <h3>Filters</h3>
            <button
              className={styles.closeFiltersBtn}
              onClick={() => setIsMobileFiltersOpen(false)}
              aria-label="Close filters"
            >
              <IoCloseOutline size={24} />
            </button>
          </div>

          <div className={styles.filterSection}>
            <h4 className={styles.filterTitle}>Category</h4>
            <div className={styles.filterGroup}>
              {['All', 'Mountain', 'Gravel', 'E-Bike'].map((cat) => (
                <button
                  key={cat}
                  className={`${styles.filterBtn} ${selectedCategory === cat ? styles.filterBtnActive : ''}`}
                  onClick={() => {
                    updateCategoryParam(cat);
                    setIsMobileFiltersOpen(false);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterSection}>
            <h4 className={styles.filterTitle}>Frame Material</h4>
            <div className={styles.filterGroup}>
              {['All', 'Carbon C', 'Carbon CC'].map((mat) => (
                <button
                  key={mat}
                  className={`${styles.filterBtn} ${selectedMaterial === mat ? styles.filterBtnActive : ''}`}
                  onClick={() => {
                    setSelectedMaterial(mat);
                    setIsMobileFiltersOpen(false);
                  }}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterSection}>
            <h4 className={styles.filterTitle}>Wheel Size</h4>
            <div className={styles.filterGroup}>
              {['All', '29"', 'MX', '700c'].map((wh) => (
                <button
                  key={wh}
                  className={`${styles.filterBtn} ${selectedWheel === wh ? styles.filterBtnActive : ''}`}
                  onClick={() => {
                    setSelectedWheel(wh);
                    setIsMobileFiltersOpen(false);
                  }}
                >
                  {wh}
                </button>
              ))}
            </div>
          </div>

          {(selectedCategory !== 'All' || selectedMaterial !== 'All' || selectedWheel !== 'All') && (
            <button className={styles.clearBtn} onClick={clearFilters}>
              Reset Filters
            </button>
          )}
        </aside>

        {/* Product Grid */}
        <main className={styles.gridContainer}>
          {filteredBikes.length === 0 ? (
            <div className={styles.noResults}>
              <h3>No bikes match your filters</h3>
              <p>Try resetting the filters or choosing another category.</p>
              <Button variant="outline" size="md" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div className={styles.bikeGrid}>
              {filteredBikes.map((bike) => {
                const defaultColor = bike.colors[0];

                return (
                  <div key={bike.id} className={styles.bikeCard}>
                    <Link href={`/bikes/${bike.slug}`} className={styles.cardImgLink}>
                      <div
                        className={styles.cardImg}
                        style={{
                          backgroundImage: `url(${defaultColor.image})`,
                          backgroundSize: 'contain',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                          backgroundColor: '#151515'
                        }}
                      >
                        <div className={styles.categoryBadge}>{bike.category}</div>
                      </div>
                    </Link>

                    <div className={styles.cardInfo}>
                      <div className={styles.cardHeader}>
                        <h3 className={styles.bikeName}>{bike.name}</h3>
                        <span className={styles.bikePrice}>
                          ${bike.basePrice.toLocaleString()}
                        </span>
                      </div>
                      <p className={styles.bikeTagline}>{bike.tagline}</p>
                      
                      <div className={styles.bikeSpecs}>
                        <div className={styles.specItem}>
                          <span>Travel</span>
                          <strong>{bike.travel.split(' / ')[0]}</strong>
                        </div>
                        <div className={styles.specItem}>
                          <span>Wheels</span>
                          <strong>{bike.wheelSize}</strong>
                        </div>
                        <div className={styles.specItem}>
                          <span>Material</span>
                          <strong>{bike.frameMaterial.split(' & ')[0]}</strong>
                        </div>
                      </div>

                      <div className={styles.cardActions}>
                        <Button href={`/bikes/${bike.slug}`} variant="primary" size="sm" className={styles.actionBtn}>
                          Configure & Buy
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function BikesPage() {
  return (
    <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', fontFamily: 'var(--font-heading)' }}>Loading Bikes Catalog...</div>}>
      <BikesContent />
    </Suspense>
  );
}
