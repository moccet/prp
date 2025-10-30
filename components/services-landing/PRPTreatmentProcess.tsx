'use client';

import styles from './PRPTreatmentProcess.module.css';

interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: 'Blood Collection',
    description: 'Small blood sample drawn (similar to routine blood test). Typically 20-60ml depending on treatment area and protocol.'
  },
  {
    number: 2,
    title: 'Centrifugation',
    description: 'Blood is centrifuged to separate and concentrate platelets. Process takes 10-15 minutes using specialized equipment.'
  },
  {
    number: 3,
    title: 'PRP Preparation',
    description: 'Concentrated platelet layer extracted and prepared for injection or topical application. May be activated.'
  },
  {
    number: 4,
    title: 'Administration',
    description: 'PRP injected into treatment area using fine needles or applied topically during microneedling. Numbing cream used for comfort.'
  }
];

export default function PRPTreatmentProcess() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <h2 className={styles.title}>The PRP Treatment Process</h2>
        <p className={styles.subtitle}>SIMPLE, SAFE AND EFFECTIVE</p>

        {/* Process Steps */}
        <div className={styles.stepsGrid}>
          {processSteps.map((step) => (
            <div key={step.number} className={styles.stepCard}>
              <div className={styles.stepNumber}>{step.number}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
