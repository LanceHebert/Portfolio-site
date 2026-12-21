import { Parallax } from "react-parallax";
import React from "react";

const HeroSection = React.memo(() => (
  <Parallax className="image" bgImage="/images/japansynth.webp" strength={800}>
    <div className="content" id="home">
      <p>
        <span className="img-txt neonTextY">
          Clinician <br />
          &amp; Technologist
        </span>{" "}
        <br /> <span className="titleName neonTextG">Lance Hebert</span>
      </p>

      <div className="arrow">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  </Parallax>
));

export default HeroSection;
