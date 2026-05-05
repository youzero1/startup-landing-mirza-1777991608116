import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at Pathway',
    initials: 'SC',
    color: '#7c6fff',
    quote:
      'Lumina cut our design-to-dev handoff from days to hours. The AI suggestions alone are worth ten times the price. Our team ships twice as fast now.',
  },
  {
    name: 'Marcus Reid',
    role: 'Lead Designer at Flux',
    initials: 'MR',
    color: '#ff6fd8',
    quote:
      "I've tried every design tool out there. Lumina is the first one that truly bridges the gap between design intent and production code. It's magical.",
  },
  {
    name: 'Priya Nair',
    role: 'Founder at BuildStack',
    initials: 'PN',
    color: '#4ade80',
    quote:
      'As a solo founder, I needed something that could grow with me. Lumina replaced three separate tools and saved us $800/month on our stack.',
  },
  {
    name: 'Jake Torres',
    role: 'Senior Engineer at Wavely',
    initials: 'JT',
    color: '#facc15',
    quote:
      'The performance out of the box is phenomenal. Our Lighthouse scores went from 60s to consistent 98s after switching to Lumina. No tuning needed.',
  },
  {
    name: 'Amelia Brooks',
    role: 'Product Manager at Nexio',
    initials: 'AB',
    color: '#38bdf8',
    quote:
      "Our entire product team got up to speed in an afternoon. The onboarding is smooth, the docs are excellent, and support responds in minutes.",
  },
  {
    name: 'Leo Vance',
    role: 'Engineering Lead at Tora',
    initials: 'LV',
    color: '#fb923c',
    quote:
      'We migrated 200k lines of legacy code to Lumina in two sprints. The codemod tooling is best-in-class and saved us weeks of manual work.',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>
            Loved by thousands of
            <span className="gradient-text"> builders</span>
          </h2>
          <p className={styles.subtitle}>
            Don't take our word for it — hear what our customers have to say.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map(({ name, role, initials, color, quote }) => (
            <div key={name} className={styles.card}>
              <Quote size={20} className={styles.quoteIcon} />
              <p className={styles.quote}>{quote}</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
                >
                  {initials}
                </div>
                <div>
                  <div className={styles.name}>{name}</div>
                  <div className={styles.role}>{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
