"use client";

import { useState } from 'react';
import Link from 'next/link';
import { IoChevronDownOutline, IoChevronForwardOutline, IoChevronBackOutline } from 'react-icons/io5';
import styles from './page.module.css';

export default function GearPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    { name: 'Ride Apparel', img: '/images/landing/nomad-action.png' },
    { name: 'Casual Wear', img: '/images/landing/rider-small.png' },
    { name: 'Headwear', img: '/images/landing/hero-rider.png' },
    { name: 'Mens', img: '/images/landing/vala-lite-action.png' },
    { name: 'Womens', img: '/images/landing/hero-jump.png' },
  ];

  // Placeholder products
  const allProducts = [
    { id: 1, name: 'Campout Bottle 32oz Smoke', price: '$22', isNew: true, category: 'Ride Apparel' },
    { id: 2, name: 'Lunch Ride Sock', price: '$20', isNew: true, category: 'Mens' },
    { id: 3, name: 'Down Time Merino Sock', price: '$25', isNew: true, category: 'Womens' },
    { id: 4, name: 'Freeza Cap', price: '$35', isNew: false, category: 'Headwear' },
    { id: 5, name: 'Chrombox Tube/Tool Strap Kit, Type 2', price: '$40', isNew: false, category: 'Ride Apparel' },
    { id: 6, name: 'Slash Bottle', price: '$15', isNew: false, category: 'Ride Apparel' },
    { id: 7, name: 'Mission Cup', price: '$30', isNew: false, category: 'Casual Wear' },
    { id: 8, name: 'Cannery Cup', price: '$30', isNew: false, category: 'Casual Wear' },
    { id: 9, name: 'Covey Cap', price: '$35', isNew: false, category: 'Headwear' },
    { id: 10, name: 'SCB Carbon Bottle Cages', price: '$65', isNew: false, category: 'Ride Apparel' },
    { id: 11, name: 'Bayley Cap', price: '$35', isNew: false, category: 'Headwear' },
    { id: 12, name: 'Ringer Sock', price: '$20', isNew: true, category: 'Mens' },
    { id: 13, name: 'Ride Sock', price: '$20', isNew: true, category: 'Womens' },
    { id: 14, name: 'Trade Walk Beanie', price: '$30', isNew: false, category: 'Headwear' },
    { id: 15, name: 'EDC Plug Kit', price: '$45', isNew: false, category: 'Ride Apparel' },
    { id: 16, name: 'Reserve Fill Valves', price: '$25', isNew: false, category: 'Ride Apparel' },
    { id: 17, name: 'Factory Racing Jersey', price: '$80', isNew: true, category: 'Mens' },
    { id: 18, name: 'Factory Racing Short', price: '$120', isNew: true, category: 'Womens' },
  ];

  const products = selectedCategory 
    ? allProducts.filter(p => p.category === selectedCategory)
    : allProducts;

  const filters = [
    { title: 'Availability', options: ['In stock (18)', 'Out of stock (5)'] },
    { title: 'Price', options: [] }, // Typically a slider
    { title: 'Color', options: ['Black (5)', 'Grey (2)', 'Red (1)', 'Blue (4)'] },
    { title: 'Product Type', options: ['Accessories (8)', 'Apparel (10)'] },
    { title: 'Fit', options: ['Regular (5)', 'Slim (3)'] },
  ];

  return (
    <div className={styles.gearPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>ACCESSORIES</h1>
        </div>
      </section>

      {/* Categories */}
      <section className={`${styles.categoriesSection} container`}>
        <h2 className={styles.sectionTitle}>CATEGORIES</h2>
        <div className={styles.catGrid}>
          {categories.map(cat => (
            <button 
              key={cat.name} 
              className={`${styles.catCard} ${selectedCategory === cat.name ? styles.catActive : ''}`} 
              style={{ backgroundImage: `url(${cat.img})` }}
              onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
            >
              <div className={styles.catOverlay} />
              <span className={styles.catTitle}>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Shop Layout */}
      <section className={`${styles.shopSection} container`}>
        <div className={styles.productCount}>
          {products.length} products {selectedCategory && `in ${selectedCategory}`}
          {selectedCategory && (
            <button 
              style={{ marginLeft: '1rem', color: 'var(--accent-red)', textDecoration: 'underline' }}
              onClick={() => setSelectedCategory(null)}
            >
              Clear Filter
            </button>
          )}
        </div>
        
        <div className={styles.shopContainer}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            {filters.map(filter => (
              <div key={filter.title} className={styles.filterGroup}>
                <div className={styles.filterHeader}>
                  <span>{filter.title}</span>
                  <IoChevronDownOutline />
                </div>
                {filter.options.length > 0 && (
                  <div className={styles.filterList}>
                    {filter.options.map(opt => (
                      <label key={opt} className={styles.filterItem}>
                        <input type="checkbox" />
                        <span>{opt}</span>
                      </label>
                    ))}
                    <span className={styles.showMore}>Show more</span>
                  </div>
                )}
              </div>
            ))}
          </aside>

          {/* Product Grid */}
          <div className={styles.productGrid}>
            {products.map(product => (
              <div key={product.id} className={styles.productCard}>
                {product.isNew && <span className={styles.newBadge}>NEW</span>}
                <div className={styles.productImgBox}>
                  {/* Placeholder image for gear */}
                  <img src="/images/landing/motor-close.png" alt={product.name} style={{ opacity: 0.1 }} />
                </div>
                <div className={styles.productInfo}>
                  <h3 className={styles.productTitle}>{product.name}</h3>
                  <span className={styles.productPrice}>{product.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className={styles.pagination}>
          <button className={styles.pageBtn} disabled><IoChevronBackOutline /></button>
          <button className={`${styles.pageBtn} ${styles.pageActive}`}>1</button>
          <button className={styles.pageBtn}>2</button>
          <button className={styles.pageBtn}><IoChevronForwardOutline /></button>
        </div>
      </section>
    </div>
  );
}
