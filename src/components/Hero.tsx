import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgGrid} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>New: AI-powered design tools</span>
          <ArrowRight size={14} />
        </div>

        <h1 className={styles.heading}>
          Build something
          <br />
          <span className="gradient-text">truly beautiful</span>
        </h1>

        <p className={styles.subheading}>
          Lumina gives your team the tools to design, collaborate, and ship
          exceptional products — faster than you ever thought possible.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for free
            <ArrowRight size={18} />
          </a>
          <button className={styles.secondaryBtn}>
            <span className={styles.playBtn}>
              <Play size={14} fill="currentColor" />
            </span>
            Watch demo
          </button>
        </div>

        <p className={styles.note}>No credit card required · Free 14-day trial</p>

        <div className={styles.heroVisual}>
          <div className={styles.dashboardMock}>
            <div className={styles.mockBar}>
              <span className={styles.dot} style={{ background: '#ff5f57' }} />
              <span className={styles.dot} style={{ background: '#febc2e' }} />
              <span className={styles.dot} style={{ background: '#28c840' }} />
              <span className={styles.mockUrl}>app.lumina.io/dashboard</span>
            </div>
            <div className={styles.mockContent}>
              <div className={styles.mockSidebar}>
                {['Dashboard', 'Projects', 'Assets', 'Team', 'Settings'].map((item) => (
                  <div key={item} className={styles.mockSidebarItem}>{item}</div>
                ))}
              </div>
              <div className={styles.mockMain}>
                <div className={styles.mockCards}>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={styles.mockCard}>
                      <div className={styles.mockCardHeader} />
                      <div className={styles.mockCardLine} />
                      <div className={styles.mockCardLineSm} />
                    </div>
                  ))}
                </div>
                <div className={styles.mockChart}>
                  {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                    <div key={i} className={styles.mockBar2} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
