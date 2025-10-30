'use client';

import Image from 'next/image';
import styles from './PRPTherapyHero.module.css';

interface PRPTherapyHeroProps {
  onBookingClick?: () => void;
}

export default function PRPTherapyHero({ onBookingClick }: PRPTherapyHeroProps) {
  const handleLearnMore = () => {
    const nextSection = document.getElementById('treatment-applications');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        {/* Left Side - Text Content */}
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Platelet-Rich Plasma <span className={styles.titleItalic}>(PRP)</span> Therapy
          </h1>
          <p className={styles.heroSubtitle}>
            Platelet-rich plasma therapy uses concentrated platelets from your own blood to support tissue healing and regeneration. From hair restoration to joint treatment and facial rejuvenation, harness your body&apos;s natural healing power.
          </p>
          <div className={styles.heroButtons}>
            <button onClick={onBookingClick} className={styles.primaryButton}>
              Book a consultation
            </button>
            <button onClick={handleLearnMore} className={styles.secondaryButton}>
              Learn more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.arrowIcon}>
                <path d="M1 15L15 1M15 1H5M15 1V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className={styles.heroImage}>
          <div className={styles.imageContainer}>
            <Image
              src="/images/prp/1.jpg"
              alt="PRP Therapy Treatment"
              width={800}
              height={1000}
              className={styles.heroImageElement}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
