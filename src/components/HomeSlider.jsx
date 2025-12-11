// HomeSlider.jsx
import React from "react";
import Slider from "react-slick";
// Remember to install react-slick and slick-carousel
// npm install react-slick slick-carousel
// You must also import the slick carousel base styles in your main App file or index.js:
// import "slick-carousel/slick/slick.css"; 
// import "slick-carousel/slick/slick-theme.css"; 
// You'll also need to import your custom CSS file (see below)

const SLIDER_SETTINGS = {
  dots: true,
  infinite: true,
  speed: 500,
  autoplay: true,
  autoplaySpeed: 2500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  // Add responsive settings for the slick dots if needed, but defaults are usually fine
};

const BANNERS = [
  "/images/banner1.jpg",
  "/images/banner2.jpg",
  "/images/banner3.jpg",
];

const HomeSlider = () => {
  return (
    // Use a top-level class for specific styling
    <div className="home-slider-container mt-4">
      <Slider {...SLIDER_SETTINGS}>
        {BANNERS.map((img, index) => (
          // Use a class here for the image wrapper
          <div key={index} className="slider-item-wrapper">
            <img
              src={img}
              alt={`Banner ${index + 1}`}
              // Use a class for the image itself to handle sizing
              className="slider-image"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HomeSlider;