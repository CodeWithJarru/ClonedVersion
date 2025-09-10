import styles from '../about/about.module.css';
import Image from 'next/image';
import Link from 'next/link';
import About from '../components/About';
import Clients from '../components/Clients';
import Trust from '../components/Trust';
import faqStyles from "./faq.module.css"
import RFAFE from '../components/RFAFE';

export default function FAQPage() {
  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1>FAQ</h1>
        <p>FAQ &rarr; Home</p>
      </section>

      {/* FAQ */}
      <div className={faqStyles.faq}>
        <div>
        <h2 className={faqStyles.h2}>Frequently Asked Questions</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex adipisci quasi iusto molestias optio ducimus. Cupiditate.</p>
        </div>
        <div className={faqStyles.q}>
            <div className={faqStyles.col}>
                <div className={faqStyles.fq}>
                Lorem ipsum dolor sit amet consectetur?
                </div>
                <div className={faqStyles.fq}>
                Amet ipsum sit constructor dolor lorem?
                </div>
                <div className={faqStyles.fq}>
                about lorem amet?
                </div>
            </div>
            <div className={faqStyles.col}>
                <div className={faqStyles.fq}>
                Lorem ipsum dolor sit amet consectetur?
                </div>
                <div className={faqStyles.fq}>
                Amet ipsum sit constructor dolor lorem?
                </div>
                <div className={faqStyles.fq}>
                about lorem amet?
                </div>
            </div>
        </div>
      </div>


      {/* RFAFE Section */}
      <RFAFE />


      {/* Trus Section */}
      <Trust />
    </div>
  );
}
