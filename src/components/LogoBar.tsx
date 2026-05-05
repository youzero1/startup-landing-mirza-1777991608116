import styles from './LogoBar.module.css';

const logos = [
  'Vercel', 'Linear', 'Notion', 'Figma', 'GitHub', 'Stripe', 'Slack',
];

export default function LogoBar() {
  return (
    <section className={styles.logoBar}>
      <div className="container">
        <p className={styles.label}>Trusted by teams at world-class companies</p>
        <div className={styles.logos}>
          {logos.map((name) => (
            <div key={name} className={styles.logo}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
