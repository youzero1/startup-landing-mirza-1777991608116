import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>
      <div className={`container ${styles.content}`}>
        <div className={styles.iconWrap}>
          <Sparkles size={28} />
        </div>
        <h2 className={styles.title}>
          Ready to build something
          <br />
          <span className="gradient-text">extraordinary?</span>
        </h2>
        <p className={styles.subtitle}>
          Join 50,000+ teams already shipping better products with Lumina.
          Start free — no credit card required.
        </p>
        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Get started free
            <ArrowRight size={18} />
          </a>
          <a href="#" className={styles.secondaryBtn}>
            Talk to sales
          </a>
        </div>
      </div>
    </section>
  );
}
