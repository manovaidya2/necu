import React from "react";
import "./Galary.css";

const galleryImages = [
  "https://necu.ac.in/assets/images/news/news-1.jpg",
  "	https://necu.ac.in/assets/images/news/news-2.jpg",
  "	https://necu.ac.in/assets/images/news/news-3.jpg",
  "https://necu.ac.in/assets/images/news/news-4.jpg",
  "https://necu.ac.in/assets/images/news/news-5.jpg",
  "https://necu.ac.in/assets/images/news/news-6.jpg",
];

const Gallery = () => {
  return (
    <section id="gallery" className="gallery">

      <h2 className="gallery-title">Gallery</h2>

      <div className="gallery-container">

        {galleryImages.map((img, index) => (
          <div className="gallery-card" key={index}>
            <img src={img} alt="gallery" />
          </div>
        ))}

      </div>

    </section>
  );
};

export default Gallery;