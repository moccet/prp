'use client';

import styles from './PRPTreatmentCards.module.css';

interface TreatmentCard {
  title: string;
  category: string;
  description: string;
  details: string[];
  price: string;
  treatmentCode: string;
}

interface PRPTreatmentCardsProps {
  onBookingClick?: (treatmentCode: string) => void;
}

const treatments: TreatmentCard[] = [
  {
    title: 'PRP for Hair Restoration',
    category: 'HAIR DENSITY TREATMENT',
    description: 'PRP may support hair regrowth in androgenetic alopecia (male/female pattern baldness). Evidence suggests improvements in hair density. (Hair PRP only, no formula)',
    details: [
      'Typical protocol: 3-6 sessions, monthly',
      'Expected results: Hair density improvement',
      'Not effective for: Complete baldness, scarring alopecia',
      'Downtime: None. Treatments every 6-12 months typical',
      'Downtime: Minimal (slight redness 24-48 hours)',
      'Combines well with: Minoxidil, Finasteride'
    ],
    price: '£395',
    treatmentCode: 'prp-hair'
  },
  {
    title: 'Hair PRP + Prescription Hair Foam',
    category: 'COMPLETE HAIR RESTORATION PACKAGE',
    description: 'Comprehensive hair restoration combining PRP therapy with prescription-grade topical treatment for enhanced results.',
    details: [
      'Includes: PRP session + prescription hair foam',
      'Typical protocol: 3-6 sessions, monthly',
      'Expected results: Enhanced hair density improvement',
      'Prescription foam: Medical-grade formulation',
      'Downtime: Minimal (slight redness 24-48 hours)',
      'Combined approach for optimal results'
    ],
    price: '£595',
    treatmentCode: 'prp-hair-package'
  },
  {
    title: 'PRP for Joint Treatment',
    category: 'OSTEOARTHRITIS & TENDON SUPPORT',
    description: 'PRP shows promise for mild-to-moderate knee osteoarthritis and certain tendon conditions. Should be considered alongside standard treatments.',
    details: [
      'Typical protocol: 1-3 injections, 2-4 weeks apart',
      'Expected results: Pain reduction (variable duration)',
      'Best for: Mild-to-moderate OA, chronic tendinopathy',
      'Not for: Severe arthritis, acute injuries, infection',
      'Downtime: 2-4 days rest, avoid strenuous activity',
      'Ultrasound guidance: Used for accuracy'
    ],
    price: '£650',
    treatmentCode: 'prp-joints'
  },
  {
    title: 'PRP Facial Rejuvenation',
    category: 'SKIN QUALITY & TEXTURE',
    description: 'PRP therapy may improve texture and tone through growth factor stimulation. Best combined with microneedling or other modalities.',
    details: [
      'Typical protocol: 3+ sessions, 4-6 weeks apart',
      'Expected results: Subtle texture/tone improvement',
      'Works best with: Microneedling combined',
      'Not replacement for: Neurotoxins, lasers',
      'Downtime: 2-3 days mild swelling',
      'Results timeline: Gradual 2-3 months'
    ],
    price: '£415',
    treatmentCode: 'prp-facial'
  },
  {
    title: 'Under Eye PRF',
    category: 'PERIORBITAL REJUVENATION',
    description: 'Platelet-Rich Fibrin (PRF) treatment specifically targeting under-eye concerns including dark circles, hollowness, and fine lines.',
    details: [
      'Typical protocol: 2-3 sessions, 4-6 weeks apart',
      'Expected results: Improved skin quality and volume',
      'Targets: Dark circles, fine lines, hollowness',
      'Natural growth factors: Longer release than PRP',
      'Downtime: 2-3 days mild swelling/bruising',
      'Results timeline: Gradual over 2-3 months'
    ],
    price: '£350',
    treatmentCode: 'prf-under-eye'
  },
  {
    title: 'Exosomes for Facial Rejuvenation',
    category: 'ADVANCED REGENERATIVE THERAPY',
    description: 'Cutting-edge exosome therapy delivering concentrated growth factors and signaling molecules for enhanced skin regeneration and rejuvenation.',
    details: [
      'Typical protocol: 2-3 sessions, 4-6 weeks apart',
      'Expected results: Enhanced collagen production',
      'Advanced technology: Next-generation regenerative',
      'Targets: Overall skin quality and texture',
      'Downtime: Minimal (1-2 days mild redness)',
      'Results timeline: Progressive over 2-4 months'
    ],
    price: '£415',
    treatmentCode: 'exosomes-facial'
  }
];

export default function PRPTreatmentCards({ onBookingClick }: PRPTreatmentCardsProps) {
  return (
    <section className={styles.section}>
      <div className={styles.scrollContainer}>
        {treatments.map((treatment, index) => (
          <div key={index} className={styles.card}>
            {/* Gradient Background */}
            <div className={styles.cardImage}></div>

            {/* Card Content */}
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{treatment.title}</h3>
              <p className={styles.cardCategory}>{treatment.category}</p>
              <p className={styles.cardDescription}>{treatment.description}</p>

              <ul className={styles.detailsList}>
                {treatment.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>

              <div className={styles.separator}></div>

              <div className={styles.cardFooter}>
                <div className={styles.priceSection}>
                  <div className={styles.price}>{treatment.price}</div>
                  <div className={styles.perSession}>per session</div>
                </div>
                <button
                  onClick={() => onBookingClick?.(treatment.treatmentCode)}
                  className={styles.bookButton}
                >
                  Book Now
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 15L15 1M15 1H5M15 1V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Package Pricing Note */}
      <div className={styles.packageNote}>
        <p>
          Package Pricing Available: 3-session packages offer 15% discount, 6-session packages offer 20% discount.
          <br />
          All packages require completion within 12 months. Consultation required before treatment.
        </p>
      </div>
    </section>
  );
}
