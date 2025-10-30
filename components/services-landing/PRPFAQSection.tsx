'use client';

import { useState } from 'react';
import styles from './PRPFAQSection.module.css';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Is PRP therapy safe?',
    answer: 'Yes, PRP therapy is considered very safe since it uses your own blood, eliminating the risk of allergic reactions or disease transmission. The procedure is minimally invasive with minimal side effects. Common temporary effects may include mild swelling, bruising, or redness at the injection site, which typically resolve within a few days. As with any medical procedure, it should be performed by qualified healthcare professionals in a sterile clinical environment.'
  },
  {
    question: 'How many treatments will I need?',
    answer: 'The number of treatments varies depending on the area being treated and your individual response. For hair restoration, typically 3-6 sessions spaced 4-6 weeks apart are recommended initially, followed by maintenance treatments every 6-12 months. For joint treatments, 1-3 injections spaced 2-4 weeks apart may be sufficient. For facial rejuvenation, 3-4 sessions spaced 4-6 weeks apart are common. Your practitioner will create a personalized treatment plan based on your specific needs and goals.'
  },
  {
    question: 'Does PRP hurt?',
    answer: 'Most patients report minimal discomfort during PRP treatments. The blood draw feels similar to any standard blood test. For injections, we use fine needles and can apply numbing cream beforehand to maximize comfort. For facial treatments, topical anesthetic is typically applied 20-30 minutes before the procedure. Joint injections may involve brief pressure or mild discomfort, but this is generally well-tolerated. Any discomfort during the procedure is temporary and most patients find it very manageable.'
  },
  {
    question: 'When will I see results?',
    answer: 'Results timeline varies by treatment area. For hair restoration, initial improvements may be visible around 3-6 months, with optimal results at 6-12 months as the hair growth cycle responds to treatment. For joint pain, some patients notice improvement within 2-4 weeks, though full effects may take 3-6 months. For facial rejuvenation, subtle improvements in skin texture and tone typically become apparent around 4-6 weeks, with continued improvement over 2-3 months as collagen production increases. Results are gradual and natural-looking.'
  },
  {
    question: 'How long do PRP results last?',
    answer: 'The longevity of PRP results depends on the treatment area and individual factors. For hair restoration, results can last 1-2 years with proper maintenance treatments. Joint pain relief duration varies significantly by condition but may last 6-12 months or longer for some patients. Facial rejuvenation results typically last 12-18 months. To maintain optimal results, periodic maintenance treatments are recommended. Your lifestyle, overall health, and adherence to post-treatment care also influence how long results last.'
  },
  {
    question: 'Who is a good candidate for PRP?',
    answer: 'Good candidates for PRP are generally healthy adults experiencing hair thinning (androgenetic alopecia), joint pain from osteoarthritis or tendon injuries, or seeking facial rejuvenation. Ideal candidates have realistic expectations and understand that PRP promotes gradual, natural improvements. PRP may not be suitable if you have certain blood disorders, active infections, skin conditions at the treatment site, or if you\'re pregnant/breastfeeding. A consultation with our medical team will determine if PRP is right for you based on your medical history and treatment goals.'
  },
  {
    question: 'Is PRP covered by insurance?',
    answer: 'PRP therapy is typically not covered by insurance in the UK as it is considered an elective cosmetic or regenerative treatment rather than a medically necessary procedure. Most patients pay out-of-pocket for PRP treatments. We offer transparent pricing and package options to make treatment more accessible. Some flexible spending accounts (FSAs) or health savings accounts (HSAs) may cover PRP in certain circumstances. We recommend checking with your insurance provider about your specific policy and can provide detailed receipts for your records.'
  }
];

export default function PRPFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Frequently Asked Questions</h2>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <svg
                  className={`${styles.arrow} ${openIndex === index ? styles.arrowOpen : ''}`}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                className={`${styles.faqAnswer} ${openIndex === index ? styles.faqAnswerOpen : ''}`}
              >
                <div className={styles.faqAnswerContent}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
