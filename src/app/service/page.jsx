import React from 'react'
import styles from '../about/about.module.css';
import Provide from '../components/Provide';
import Solutions from '../components/Solutions';
import ChooseUs from '../components/ChooseUs';
import Clients from '../components/Clients';
import Testimonials from '../components/Testimonials';
import Trust from '../components/Trust';


export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 style={{color: "white"}}>Services</h1>
        <p>Services &rarr; Home</p>
      </section>
      {/* Provide Section */}
      <Provide />
      {/* Solution Section */}
      <Solutions />
      {/* Choose Us */}
      <ChooseUs />
      {/* Testimonials Section */}
      <Testimonials />
      {/* Clients Section */}
      <Clients />
      {/* Trust */}
      <Trust />
    </div>
  )
}
