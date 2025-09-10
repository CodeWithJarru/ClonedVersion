"use client";
import React from "react";
import Image from "next/image";
import styles from "../page.module.css"; // Import CSS module

const Clients = () => {
  const logos = [
    { src: "/logo2.png", alt: "Client 2" },
    { src: "/logo3.png", alt: "Client 3" },
    { src: "/logo4.png", alt: "Client 4" },
    { src: "/logo5.png", alt: "Client 5" },
  ];

  return (
    <section className={styles.clients}>
      <div className={styles.con}>
        <h2 className={styles.title}>1700+ Happy Clients All Over World</h2>
        <div className={styles.logos}>
          {logos.map((logo, index) => (
            <div className={styles.logo} key={index}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={200}
                height={160}
                className={styles.logoImg}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
