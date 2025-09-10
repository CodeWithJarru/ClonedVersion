import React from 'react'
import styles from '../about/about.module.css';
import Solutions from '../components/Solutions';
import Gallery from '../components/Gallery';
import Quote from '../components/Quote';


export default function ProjectsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 style={{color: "white"}}>Project</h1>
        <p>Project &rarr; Home</p>
      </section>
      {/* Provide Section */}
      <Gallery />
      {/* Choose Us */}
      <Quote />
      {/* Solution Section */}
      <Solutions />
    </div>
  )
}
