"use client";
import React from "react";
import styles from "../page.module.css";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>
        {/* Left Side - Form */}
        <div className={styles.formWrapper}>
          <h5 className={styles.subTitle}>Contact</h5>
          <h2 className={styles.title}>Send A Message</h2>
          <p className={styles.desc}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
            luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>

          <form className={styles.form}>
            <div className={styles.row}>
              <input className={styles.input} type="text" placeholder="Name" />
              <input className={styles.input} type="text" placeholder="Phone" />
            </div>
            <input className={styles.input} type="email" placeholder="Email" />
            <input className={styles.input} type="text" placeholder="Subject" />
            <textarea className={styles.textarea} placeholder="Message..."></textarea>
            <button type="submit" className={styles.btn}>
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side - Map + Info */}
        <div className={styles.infoWrapper}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19801.301621594465!2d-0.141!3d51.506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604ce1e2bbf8d%3A0xf85fffb0a1d09c!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1682686000000!5m2!1sen!2suk"
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>

          <div className={styles.contactInfo}>
            <h3>Get In Touch</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
              luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>

            <div className={styles.infoItem}>
              <FaMapMarkerAlt className={styles.icon} />
              <div>
                <h4>Location</h4>
                <p>99 Roving St., Big City, PKU</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <FaEnvelope className={styles.icon} />
              <div>
                <h4>Email</h4>
                <p>hello@awesomesite.com</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <FaPhoneAlt className={styles.icon} />
              <div>
                <h4>Phone</h4>
                <p>+123-234-1234</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
