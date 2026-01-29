import { useEffect } from "react";
import "./About.css";

const About_Us: React.FC = () => {
  

  useEffect(() => {
    // Animation observer
    const elements = document.querySelectorAll("[data-animate]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="container">
        <h2>About The South Indian Kitchen</h2>
        <div className="row align-items-center flex-nowrap ">
          <div className="col-lg-6 about-text" data-animate="fade-in">
            <p>
              Welcome to <strong>The South Indian Kitchen</strong> — where
              authentic flavors meet tradition. We bring you a variety of
              hand-crafted South Indian dishes inspired by the rich food culture
              of Tamil Nadu, Andhra, Kerala, and Karnataka.
            </p>
            <p>
              From crispy dosas to aromatic curries and filter coffee, every
              recipe is made with love, using fresh ingredients and traditional
              cooking methods. Our goal is to preserve the heritage of Indian
              cuisine while offering a modern dining experience.
            </p>
            <p>
              Whether it’s a family meal, festive catering, or a quick snack,
              The South Indian Kitchen adds a homely touch to every bite.
            </p>
          </div>

          <div className="col-lg-6 text-center" data-animate="fade-in">
            <img
              src="/g4.png"
              alt="South Indian traditional food"
              className="about-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About_Us;
