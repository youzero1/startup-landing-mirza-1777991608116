import { Check } from 'lucide-react';
import clsx from 'clsx';
import styles from './Pricing.module.css';

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: '/ month',
    description: 'Perfect for solo developers and small projects.',
    features: [
      '1 project',
      '5 collaborators',
      '5 GB storage',
      'Basic analytics',
      'Community support',
    ],
    cta: 'Start for free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/ month',
    description: 'Everything you need to build and ship fast.',
    features: [
      'Unlimited projects',
      '25 collaborators',
      '50 GB storage',
      'Advanced analytics',
      'Priority support',
      'Custom domains',
      'AI-powered tools',
    ],
    cta: 'Start 14-day trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored solutions for large-scale teams.',
    features: [
      'Everything in Pro',
      'Unlimited collaborators',
      'Unlimited storage',
      'SSO & SAML',
      'Dedicated support',
      'SLA guarantee',
      'On-premise option',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.title}>
            Simple,
            <span className="gradient-text"> transparent</span> pricing
          </h2>
          <p className={styles.subtitle}>
            Start free. Scale as you grow. No surprise fees, ever.
          </p>
        </div>

        <div className={styles.grid}>
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={clsx(styles.card, tier.highlighted && styles.highlighted)}
            >
              {tier.highlighted && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}
              <div className={styles.tierName}>{tier.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{tier.price}</span>
                {tier.period && <span className={styles.period}>{tier.period}</span>}
              </div>
              <p className={styles.desc}>{tier.description}</p>
              <ul className={styles.features}>
                {tier.features.map((f) => (
                  <li key={f} className={styles.featureItem}>
                    <Check size={16} className={styles.checkIcon} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={clsx(styles.cta, tier.highlighted && styles.ctaHighlighted)}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
