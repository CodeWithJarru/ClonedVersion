import React from 'react'
import styles from '../about/about.module.css';
import Contact from '../components/ContactUs';
import Trust from '../components/Trust';


export default function ProjectsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 style={{color: "white"}}>Contact</h1>
        <p>Contact &rarr; Home</p>
      </section>
      {/* Contact Section */}
      <Contact />
      {/* Trust */}
      <Trust />
    </div>
  )
}
