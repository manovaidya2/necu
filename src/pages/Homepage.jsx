import React from 'react';
import './Homepage.css';

const Homepage = () => {
  return (
    <main className="homepage">
      <div className="container">
        <section className="hero">
          <h1>Welcome to North East Christian University</h1>
          <p>Empowering minds, transforming lives — your future begins here.</p>
          <a href="https://www.necu.ac.in/" className="btn">Explore More</a>
        </section>
      </div>
    </main>
  );
};

export default Homepage;