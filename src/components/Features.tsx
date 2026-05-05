import { Zap, Layers, Shield, BarChart2, Users, Cpu } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    Icon: Zap,
    title: 'Lightning Fast',
    description:
      'Our optimized build pipeline delivers assets in milliseconds, so your users never wait.',
    color: '#7c6fff',
  },
  {
    Icon: Layers,
    title: 'Component Library',
    description:
      'Hundreds of ready-made, accessible components to accelerate your UI development.',
    color: '#ff6fd8',
  },
  {
    Icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC2 Type II certified with end-to-end encryption, SSO, and granular permissions.',
    color: '#4ade80',
  },
  {
    Icon: BarChart2,
    title: 'Real-time Analytics',
    description:
      'Track every interaction with beautiful dashboards and actionable insights.',
    color: '#facc15',
  },
  {
    Icon: Users,
    title: 'Team Collaboration',
    description:
      'Invite unlimited collaborators, leave comments, and ship together in real time.',
    color: '#38bdf8',
  },
  {
    Icon: Cpu,
    title: 'AI-Powered',
    description:
      'Smart suggestions, auto-layout, and one-click code generation powered by AI.',
    color: '#fb923c',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.title}>
            Everything you need to
            <span className="gradient-text"> ship faster</span>
          </h2>
          <p className={styles.subtitle}>
            Lumina brings together design, development, and delivery in one unified platform.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map(({ Icon, title, description, color }) => (
            <div key={title} className={styles.card}>
              <div className={styles.iconWrap} style={{ '--icon-color': color } as React.CSSProperties}>
                <Icon size={22} />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDesc}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
