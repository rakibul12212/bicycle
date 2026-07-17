"use client";

import { useState } from 'react';
import { IoClose } from 'react-icons/io5';
import styles from './SizingModal.module.css';

export default function SizingModal({ isOpen, onClose, bike }) {
  const [activeTab, setActiveTab] = useState('sizing'); // 'sizing' or 'geometry'
  const [openAccordion, setOpenAccordion] = useState('personal');

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.titleArea}>
            <span className={styles.bikeName}>{bike.name} DEORE</span>
            <h2>SIZING & GEOMETRY</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <IoClose size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'sizing' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('sizing')}
          >
            Frame Sizing
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'geometry' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('geometry')}
          >
            Bike Geometry
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {activeTab === 'sizing' ? (
            <div className={styles.sizingGrid}>
              {/* Left Col: Accordions */}
              <div className={styles.accordionCol}>
                <h3 className={styles.sectionTitle}>Find your Size</h3>
                <p className={styles.introText}>
                  If you're on the cusp between the recommended height range of two sizes, the absolute best thing is to try to ride them both. At a minimum, check the stack/reach measurements on your current bike and compare it to the new model you are looking at to get an idea of a fit you are already comfortable with. If riding the bike is not an option, consider the following.
                </p>
                
                <div className={styles.accordion}>
                  <div className={styles.accItem}>
                    <button 
                      className={styles.accHeader} 
                      onClick={() => setOpenAccordion(openAccordion === 'personal' ? '' : 'personal')}
                    >
                      <span>{openAccordion === 'personal' ? '-' : '+'}</span> Personal Preference
                    </button>
                    {openAccordion === 'personal' && (
                      <div className={styles.accContent}>
                        Some riders prefer a longer bike for stability at speed, while others prefer a shorter bike for agility and easier handling.
                      </div>
                    )}
                  </div>
                  <div className={styles.accItem}>
                    <button 
                      className={styles.accHeader} 
                      onClick={() => setOpenAccordion(openAccordion === 'body' ? '' : 'body')}
                    >
                      <span>{openAccordion === 'body' ? '-' : '+'}</span> Body Dimension
                    </button>
                    {openAccordion === 'body' && (
                      <div className={styles.accContent}>
                        Proportionally long legs and a shorter torso might steer you toward a smaller frame, while a long torso and shorter legs often works best with a larger frame.
                      </div>
                    )}
                  </div>
                  <div className={styles.accItem}>
                    <button 
                      className={styles.accHeader} 
                      onClick={() => setOpenAccordion(openAccordion === 'support' ? '' : 'support')}
                    >
                      <span>?</span> Unsure on Size? Chat with Rider Support
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Col: Visual Chart */}
              <div className={styles.chartCol}>
                <div className={styles.chartHeader}>
                  <span>IN</span> / <span>CM</span>
                </div>
                <div className={styles.chartBody}>
                  {/* Small */}
                  <div className={styles.sizeRow}>
                    <div className={styles.sizeLabel}>Small</div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ left: '0%', width: '25%' }}>
                        <span className={styles.heightLabelTop}>5'1" - 5'5"</span>
                        <span className={styles.reachLabelBottom}>Reach: {bike.geometry.reach['S'] || '435'}mm</span>
                      </div>
                    </div>
                  </div>
                  {/* Medium */}
                  <div className={styles.sizeRow}>
                    <div className={styles.sizeLabel}>Medium</div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ left: '25%', width: '25%' }}>
                        <span className={styles.heightLabelTop}>5'5" - 5'9"</span>
                        <span className={styles.reachLabelBottom}>Reach: {bike.geometry.reach['M'] || '455'}mm</span>
                      </div>
                    </div>
                  </div>
                  {/* Large */}
                  <div className={styles.sizeRow}>
                    <div className={styles.sizeLabel}>Large</div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ left: '50%', width: '25%' }}>
                        <span className={styles.heightLabelTop}>5'9" - 6'1"</span>
                        <span className={styles.reachLabelBottom}>Reach: {bike.geometry.reach['L'] || '475'}mm</span>
                      </div>
                    </div>
                  </div>
                  {/* X-Large */}
                  <div className={styles.sizeRow}>
                    <div className={styles.sizeLabel}>X-Large</div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ left: '70%', width: '25%' }}>
                        <span className={styles.heightLabelTop}>6'0" - 6'4"</span>
                        <span className={styles.reachLabelBottom}>Reach: {bike.geometry.reach['XL'] || '495'}mm</span>
                      </div>
                    </div>
                  </div>
                  {/* XX-Large */}
                  <div className={styles.sizeRow}>
                    <div className={styles.sizeLabel}>XX-Large</div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ left: '90%', width: '10%' }}>
                        <span className={styles.heightLabelTop}>6'4" - 6'7"</span>
                        <span className={styles.reachLabelBottom}>Reach: {bike.geometry.reach['XXL'] || '520'}mm</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.geometryWrapper}>
              <div className={styles.geomHeader}>All units are in millimeters or degrees.</div>
              <div className={styles.tableWrapper}>
                <table className={styles.geomTable}>
                  <thead>
                    <tr>
                      <th></th>
                      <th>S</th>
                      <th>M</th>
                      <th>L</th>
                      <th>XL</th>
                      <th>XXL</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Reach</strong> (Hi/Lo)</td>
                      <td>{bike.geometry.reach['S'] || '435'}</td>
                      <td>{bike.geometry.reach['M'] || '455'}</td>
                      <td>{bike.geometry.reach['L'] || '475'}</td>
                      <td>{bike.geometry.reach['XL'] || '495'}</td>
                      <td>{bike.geometry.reach['XXL'] || '520'}</td>
                    </tr>
                    <tr>
                      <td><strong>Stack</strong> (Hi/Lo)</td>
                      <td>{bike.geometry.stack['S'] || '624'}</td>
                      <td>{bike.geometry.stack['M'] || '633'}</td>
                      <td>{bike.geometry.stack['L'] || '643'}</td>
                      <td>{bike.geometry.stack['XL'] || '660'}</td>
                      <td>{bike.geometry.stack['XXL'] || '671'}</td>
                    </tr>
                    <tr>
                      <td><strong>Head Tube Angle</strong> (Hi/Lo)</td>
                      <td>{bike.geometry.headAngle['S'] || '63.6°'}</td>
                      <td>{bike.geometry.headAngle['M'] || '63.6°'}</td>
                      <td>{bike.geometry.headAngle['L'] || '63.6°'}</td>
                      <td>{bike.geometry.headAngle['XL'] || '63.6°'}</td>
                      <td>{bike.geometry.headAngle['XXL'] || '63.6°'}</td>
                    </tr>
                    <tr>
                      <td><strong>Seat Tube Angle</strong> (Hi/Lo)</td>
                      <td>{bike.geometry.seatAngle['S'] || '78°'}</td>
                      <td>{bike.geometry.seatAngle['M'] || '78.2°'}</td>
                      <td>{bike.geometry.seatAngle['L'] || '78.6°'}</td>
                      <td>{bike.geometry.seatAngle['XL'] || '78.7°'}</td>
                      <td>{bike.geometry.seatAngle['XXL'] || '78.9°'}</td>
                    </tr>
                    <tr>
                      <td><strong>Chainstay Length</strong> (Hi/Lo)</td>
                      <td>{bike.geometry.chainstay['S'] || '438'}</td>
                      <td>{bike.geometry.chainstay['M'] || '441'}</td>
                      <td>{bike.geometry.chainstay['L'] || '444'}</td>
                      <td>{bike.geometry.chainstay['XL'] || '447'}</td>
                      <td>{bike.geometry.chainstay['XXL'] || '451'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
