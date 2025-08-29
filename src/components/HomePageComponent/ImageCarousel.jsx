import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ImageCarousel() {
  const images = [
    "https://img.freepik.com/free-photo/standard-quality-control-collage-concept_23-2149595847.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
    "https://img.freepik.com/free-photo/business-concept-with-team-close-up_23-2149151159.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
    "https://img.freepik.com/free-vector/communication-flat-icon_1262-18771.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
    "https://img.freepik.com/premium-photo/business-concept_173387-5906.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
    "https://img.freepik.com/free-photo/standard-quality-control-collage-concept_23-2149595847.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows:false,
  };

  return (
    <div className="container mx-auto rounded-md overflow-hidden">
      <Slider {...settings} className="rounded-md">
        {images.map((url, index) => (
          <div key={index} className="rounded-md">
            <img
              src={url}
              alt={`Slide ${index + 1}`}
              className="w-full h-60 object-cover rounded-md"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ImageCarousel;
