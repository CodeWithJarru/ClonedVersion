import React from 'react';
import styles from '../page.module.css';

export default function Gallery() {
  const images = [
    { src: "/hero.jpg" },
    // { src: "/a.jpg" },
    { src: "/rfafe.jpg" },
    // { src: "/f.jpg" },
    { src: "/h.jpg" },
    // { src: "/r.jpg" },
  ];

  return (
    <section className={styles.gallerySection}>
      <div className={styles.gallery}>
        {images.map((img, index) => (
          <div key={index} className={styles.galleryItem}>
            <img src={img.src} alt={`Gallery ${index + 1}`} className={styles.galleryImg} width={"410px"} height={"350px"} />
          </div>
        ))}
      </div>
    </section>
  );
}
