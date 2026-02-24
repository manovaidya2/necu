import React from "react";
import "./Faculty.css";

const faculties = [

  {
    title: "Faculty Of Engineering and Technology & Applied Sciences",
    image: "	https://necu.ac.in/assets/images/f1.jpg",
  },
  {
    title: "Faculty Of Business & Management",
    image: "https://necu.ac.in/assets/images/f2.jpg",
  },
  {
    title: "Faculty Of Medical & Paramedical Sciences",
    image: "https://necu.ac.in/assets/images/f4.jpg",
  },
  {
    title: "Faculty Of Education",
    image: "https://necu.ac.in/assets/images/f5.jpg",
  },
  {
    title: "Faculty Of Hospitality & Tourism Management",
    image: "https://necu.ac.in/assets/images/f6.png",
  },
  {
    title: "Faculty Of Agriculture & Horticulture",
    image: "https://necu.ac.in/assets/images/f7.jpg",
  },
  {
    title: "Faculty Of Fine Arts & Design",
    image: "https://necu.ac.in/assets/images/f8.jpg",
  },
  {
    title: "Faculty Of Commerce",
    image: "https://necu.ac.in/assets/images/f9.png",
  },
  {
    title: "Faculty Of Science",
    image: "https://necu.ac.in/assets/images/f10.jpg",
  },
  {
    title: "Faculty Of Arts & Social Science",
    image: "https://necu.ac.in/assets/images/f11.jpeg",
  },
  {
    title: "Faculty Of Research",
    image: "https://necu.ac.in/assets/images/f12.jpg",
  },
  {
    title: "Faculty Of Nursing",
    image: "https://necu.ac.in/assets/images/faculty-of-nursing.jpg",
  },

];

const Faculties = () => {
  return (
    <section id="faculties" className="faculties">

      <h2 className="faculties-title">FACULTIES</h2>

      <div className="faculties-container">

        {faculties.map((faculty, index) => (
          <div className="faculty-card" key={index}>

            <div className="faculty-image">
              <img src={faculty.image} alt="" />
            </div>

            <div className="faculty-text">
              {faculty.title}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Faculties;