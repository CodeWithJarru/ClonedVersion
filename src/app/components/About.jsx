'use client'
import React from "react";
import Image from "next/image";
import styles from "../page.module.css";

const About = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        
        {/* Left Side - Image with overlays */}
        <div className={styles.imageWrapper}>
          <Image
            src="/a.jpg"
            alt="Roofing Worker"
            width={600}
            height={700}
            className={styles.workerImage}
          />

          {/* Overlay Boxes */}
          <div className={styles.boxes}>

          <div className={styles.overlayBox}>
            <h4 className={styles.overlayTitle}>
              <span>🤝</span> Trusted Company
            </h4>
            <p>Duis nec volutpat lacus.<br />Maecenas libero diam</p>
          </div>

          <div className={styles.overlayBox}>
            <h4 className={styles.overlayTitle}>
              <span>👨‍🔧</span> 19+ Experienced
            </h4>
            <p>Duis nec volutpat lacus.<br />Maecenas libero diam</p>
          </div>

          <div className={styles.overlayBox}>
            <h4 className={styles.overlayTitle}>
              <span>⏰</span> 24/7 Support
            </h4>
            <p>Duis nec volutpat lacus.<br />Maecenas libero diam</p>
          </div>
        </div>
        </div>

        {/* Right Side - Content */}
        <div className={styles.content}>
          <p className={styles.subheading}>About Us</p>
          <h2 className={styles.heading}>
            Providers Of Skilled And <br /> High-Quality Roofing Services
          </h2>
          <p className={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean quis tristique
            quam. Nunc eget rutrum metus. Aliquam porttitor feugiat leo, eget aliquet ligula.
            Vestibulum eget purus neque.
          </p>

          {/* Bottom Features */}
          <div className={styles.features}>
            <div>
              <h4 className={styles.featureTitle}>
                <span>🛠</span> Innovative Work
              </h4>
              <p>
                Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere
                cubilia curae; Mauris et tincidunt libero.
              </p>
            </div>
            <div>
              <h4 className={styles.featureTitle}>
                <span>🏆</span> Certified Company
              </h4>
              <p>
                Praesent ultricies lorem bibendum venenatis imperdiet. Pellentesque vel lorem
                in lectus porttitor bibendum.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
