import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'Is there a free plan?',
    a: 'Yes! Our Starter plan is free forever with 1 project and 5 collaborators. No credit card required to sign up.',
  },
  {
    q: 'How does the 14-day trial work?',
    a: 'Sign up for the Pro plan and you get full access for 14 days, no charge. If you love it, we bill you at the end of the trial. Cancel anytime before with zero cost.',
  },
  {
    q: 'Can I cancel anytime?',
    a: "Absolutely. There's no long-term contract. You can cancel your subscription at any moment from your account settings. You'll retain access until the end of your billing period.",
  },
  {
    q: 'Do you support custom domains?',
    a: 'Custom domains are available on the Pro and Enterprise plans. You can connect unlimited custom domains and we handle SSL certificates automatically.',
  },
  {
    q: 'What does enterprise support include?',
    a: 'Enterprise support includes a dedicated account manager, 24/7 phone and chat access, a guaranteed 2-hour response SLA, onboarding assistance, and custom training sessions for your team.',
  },
  {
    q: 'Is my data secure?',
    a: 'Security is our top priority. Lumina is SOC 2 Type II certified, encrypts all data at rest and in transit, and offers role-based access control, SSO, and audit logs on Enterprise plans.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.title}>
            Frequently asked
            <span className="gradient-text"> questions</span>
          </h2>
          <p className={styles.subtitle}>
            Can't find the answer you're looking for? Reach out to our support team.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={clsx(styles.item, open === i && styles.itemOpen)}
            >
              <button
                className={styles.question}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={clsx(styles.chevron, open === i && styles.chevronOpen)}
                />
              </button>
              <div className={clsx(styles.answer, open === i && styles.answerOpen)}>
                <div className={styles.answerInner}>{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
