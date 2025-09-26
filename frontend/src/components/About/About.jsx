import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { assets } from "../../assets/assets";

const About = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    adaptiveHeight: true,
  };

  return (
    <div className="about-container mt-10">
      <Slider {...settings}>
        <div>
          <div
            className="slide-content "
            style={{
              backgroundColor: "#f3f4f6",
              height: "700px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h2>Cover 1</h2>
          </div>
        </div>
        <div>
          <div
            className="slide-content"
            style={{
              backgroundColor: "#e5e7eb",
              height: "700px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h2>Second slide</h2>
          </div>
        </div>
        <div>
          <div
            className="slide-content"
            style={{
              backgroundColor: "#d1d5db",
              height: "700px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h2>Third slide</h2>
          </div>
        </div>
      </Slider>

      <div className="about-text text-xl mt-20  text-center flex ">
        <p>
          CS Enterprises has been a beacon of excellence in the photocopy
          machine industry for over 20 years, earning a reputation for
          reliability and exceptional customer service. Under the visionary
          leadership of CEO S.J.J. Dimuth, the company imports a wide range of
          premium photocopy machines from renowned global brands such as
          Kyocera, Canon, Xerox, Konica, and Toshiba. Whether you are looking
          for brand new or expertly conditioned machines, CS Enterprises ensures
          superior quality and performance tailored to your business needs. In
          addition to offering top-tier machines, the company provides a
          comprehensive selection of genuine spare parts, guaranteeing seamless
          maintenance and long-term functionality. Committed to innovation and
          customer satisfaction, CS Enterprises continues to be the trusted
          partner for businesses seeking dependable copying solutions and
          unparalleled service excellence.
        </p>
      </div>
    </div>
  );
};

export default About;
