import React from 'react';
import Navbar from './components/Navbar';

import Footer from './components/Footer';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Galary';
import Contact from './components/Contact';
import Faculties from './components/Faculty';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Faculties />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;