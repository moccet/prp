'use client';

import styles from './PRPTreatmentApplications.module.css';

export default function PRPTreatmentApplications() {
  const statistics = [
    { percentage: '85%', label: 'PATIENT SATISFACTION' },
    { percentage: '73%', label: 'INCREASED HAIR DENSITY' },
    { percentage: '68%', label: 'JOINT PAIN RELIEF' },
    { percentage: '92%', label: 'SKIN TEXTURE ENHANCEMENT' },
  ];

  return (
    <section id="treatment-applications" className={styles.section}>
      <div className={styles.container}>
        {/* Main Title */}
        <h2 className={styles.title}>PRP Treatment Applications</h2>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Autologous <span className={styles.italic}>Regenerative</span> Treatment,{' '}
          <span className={styles.italic}>Evidence</span>-Based Applications
        </p>

        {/* Statistics Grid */}
        <div className={styles.statisticsGrid}>
          {statistics.map((stat, index) => (
            <div key={index} className={styles.statItem}>
              <div className={styles.percentage}>{stat.percentage}</div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className={styles.description}>
          Platelet-Rich Plasma therapy is a novel regenerative treatment that uses your own blood&apos;s healing properties to stimulate natural recovery and rejuvenation.
          By concentrating platelets from your blood, we create a powerful healing serum rich in growth factors that accelerate tissue repair, reduce inflammation, and
          promote cellular regeneration.
        </p>
      </div>
    </section>
  );
}
