import styles from './about.module.css';
import Image from 'next/image';
import Link from 'next/link';
import About from '../components/About';
import Clients from '../components/Clients';
import Trust from '../components/Trust';

export default function AboutPage() {
  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1>About Us</h1>
        <p>About Us &rarr; Home</p>
      </section>

      {/* About Content */}
      <About />

      {/* Client Logos */}
      <Clients />

      <Trust />

      {/* Team Section */}
      <section className={styles.team}>
        <div className={styles.member}>
          <Image src="/c1.jpg" alt="Team member" width={200} height={250} />
          <h4>Jhon Shelby</h4>
          <p>Diatap Founder</p>
        </div>
        <div className={styles.member}>
          <Image src="/c2.jpg" alt="Team member" width={200} height={250} />
          <h4>Kissie Ling</h4>
          <p>Diatap Founder</p>
        </div>
        <div className={styles.teamText}>
          <h4>Our Value</h4>
          <h2>Teamwork Makes Dream Work</h2>
          <p>Vivamus maximus leo metus, ac consequat sem rhoncus non.</p>
          <Link href="#" className={styles.teamBtn}>More Team</Link>
        </div>
      </section>
    </div>
  );
}
