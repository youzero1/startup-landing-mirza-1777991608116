import { Zap, Twitter, Github, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

const links = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Docs', 'Guides', 'API Reference', 'Status'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <a href="#" className={styles.logo}>
            <Zap size={20} className={styles.logoIcon} />
            <span>Lumina</span>
          </a>
          <p className={styles.tagline}>
            Design, build, and ship beautiful products — faster than ever.
          </p>
          <div className={styles.social}>
            <a href="#" className={styles.socialLink} aria-label="Twitter">
              <Twitter size={18} />
            </a>
            <a href="#" className={styles.socialLink} aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="#" className={styles.socialLink} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {Object.entries(links).map(([section, items]) => (
          <div key={section} className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>{section}</h4>
            <ul className={styles.linkList}>
              {items.map((item) => (
                <li key={item}>
                  <a href="#" className={styles.link}>{item}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.copy}>
            © {new Date().getFullYear()} Lumina, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
