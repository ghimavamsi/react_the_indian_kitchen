import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useEffect } from "react";
import "./Slider.css";

const Slider: React.FC = () => {
  useEffect(() => {
    const carousel = document.getElementById("carouselExample");
    if (!carousel) return;

    let intervalId: ReturnType<typeof setInterval>;

    const startAutoSlide = () => {
      intervalId = setInterval(() => {
        const nextBtn = carousel.querySelector(".carousel-control-next") as HTMLElement | null;
        nextBtn?.click();
      }, 4000);
    };

    const stopAutoSlide = () => clearInterval(intervalId);

    startAutoSlide();
    carousel.addEventListener("mouseenter", stopAutoSlide);
    carousel.addEventListener("mouseleave", startAutoSlide);

    return () => {
      stopAutoSlide();
      carousel.removeEventListener("mouseenter", stopAutoSlide);
      carousel.removeEventListener("mouseleave", startAutoSlide);
    };
  }, []);

  return (
    <div id="carouselExample" className="carousel slide p-3">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="/s1.jpg" className="d-block w-100" alt="Delicious South Indian Dish" />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption d-none d-md-block">
            <h2>Welcome to The South Indian Kitchen</h2>
            <p>Authentic flavors from our home to your plate</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src="/s2.jpg" className="d-block w-100" alt="Traditional Indian Cuisine" />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption d-none d-md-block">
            <h2>Experience True Taste</h2>
            <p>Every dish tells a story of rich culture and tradition</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src="/s3.jpg" className="d-block w-100" alt="South Indian Food" />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption d-none d-md-block">
            <h2>Fresh. Local. Homemade.</h2>
            <p>Bringing warmth and flavor in every bite</p>
          </div>
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Slider;
