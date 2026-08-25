import styles from './AboutUs.module.css';

export default function AboutUs() {
  const cards = [
    {
      role: 'For Institutions',
      title: 'Seamless Integration & Oversight',
      description: 'Easily onboard your students and manage verified therapists. Monitor aggregate wellness trends and ensure student support with robust, compliant tools designed for schools and universities.',
      features: ['Easy student onboarding', 'Compliance & security tracking', 'Wellness trend insights'],
      icon: '🏛️'
    },
    {
      role: 'For Therapists',
      title: 'Empower Your Online Practice',
      description: 'Set your availability, manage student bookings, conduct HIPAA-compliant teletherapy sessions, and track notes—all inside a single streamlined and automated workspace.',
      features: ['Flexible scheduling tools', 'HIPAA-compliant video rooms', 'Automated practice management'],
      icon: '🧠'
    },
    {
      role: 'For Students',
      title: 'A Safe Space to Grow & Heal',
      description: 'Get matched with a therapist who understands your academic and personal struggles. Book confidential sessions at times that work with your busy schedule.',
      features: ['Instant matching process', '100% confidential support', 'Flexible, user-friendly bookings'],
      icon: '🎓'
    }
  ];

  return (
    <section id="about" className={`${styles.aboutSection} section-padding`}>
      <div className={`${styles.aboutContainer} container`}>
        <div className={styles.header}>
          <span className={styles.sectionSubtitle}>Who We Are</span>
          <h2 className={styles.sectionTitle}>
            Bridging the Gap in <span className="text-gradient">Student Wellness</span>
          </h2>
          <p className={styles.sectionDesc}>
            Academic life can be overwhelming. WTF (Work Through Frustration) was founded to give educational institutions a robust infrastructure to connect students with professional mental health support. We turn frustration into understanding, and struggles into strength.
          </p>
        </div>

        <div className={styles.grid}>
          {cards.map((card, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>{card.icon}</span>
                <span className={styles.cardRole}>{card.role}</span>
              </div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.description}</p>
              
              <ul className={styles.featureList}>
                {card.features.map((feat, fIdx) => (
                  <li key={fIdx} className={styles.featureItem}>
                    <svg className={styles.checkIcon} viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.missionBox}>
          <div className={styles.missionContent}>
            <h3 className={styles.missionTitle}>Our Vision</h3>
            <p className={styles.missionText}>
              "To create an academic environment where no student feels isolated by frustration. We believe that mental health is a foundation for learning, and that every institution should be equipped with the tools to provide high-quality support."
            </p>
            <div className={styles.missionAuthor}>
              <span className={styles.authorName}>WTF Founders</span>
              <span className={styles.authorTitle}>Academic Wellness Advocates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
