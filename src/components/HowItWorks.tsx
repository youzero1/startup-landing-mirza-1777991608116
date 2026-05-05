import { UserPlus, Settings, Rocket } from 'lucide-react';
import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    Icon: UserPlus,
    title: 'Create your account',
    description:
      'Sign up for free in under 30 seconds. No credit card required. Your workspace is ready instantly.',
  },
  {
    number: '02',
    Icon: Settings,
    title: 'Configure your project',
    description:
      'Import existing assets or start fresh. Our AI assistant helps you set up in minutes, not hours.',
  },
  {
    number: '03',
    Icon: Rocket,
    title: 'Ship with confidence',
    description:
      'One-click deploy to any platform. Built-in CI/CD, testing, and rollback support included.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.bg} />
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>How it works</span>
          <h2 className={styles.title}>
            Up and running in
            <span className="gradient-text"> three steps</span>
          </h2>
          <p className={styles.subtitle}>
            We've removed every obstacle between you and a production-ready product.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map(({ number, Icon, title, description }, i) => (
            <div key={number} className={styles.step}>
              {i < steps.length - 1 && <div className={styles.connector} />}
              <div className={styles.stepTop}>
                <div className={styles.numberWrap}>
                  <span className={styles.number}>{number}</span>
                  <div className={styles.iconRing}>
                    <Icon size={24} className={styles.stepIcon} />
                  </div>
                </div>
              </div>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepDesc}>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
