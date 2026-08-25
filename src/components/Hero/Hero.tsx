import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={`${styles.heroContainer} container`}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgePulse}></span>
            Mental Wellness for Education
          </div>
          <h1 className={styles.title}>
            Transform <span className="text-gradient">Frustration</span> Into Student Focus
          </h1>
          <p className={styles.subtitle}>
            WTF (Work Through Frustration) is a premium, secure mental health platform connecting institutions, students, and licensed therapists. We help students process academic and life challenges into growth.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="#contact" className={styles.primaryCta}>
              Partner With Us
            </Link>
            <Link href="#about" className={styles.secondaryCta}>
              Explore Platform
            </Link>
          </div>
          
        </div>
        
        <div className={styles.visual}>
          {/* <div className={styles.imageWrapper}> */}
            <Image
              src="/hero_right1.png"
              alt="A colorful mechanical and human profile representing the mind behind Work Through Frustration"
              width={1024}
              height={768}
              priority
              className={styles.heroImage}
            />
          {/* </div> */}
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Confidential</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Licensed Therapists</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>10k+</span>
              <span className={styles.statLabel}>Students Supported</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
