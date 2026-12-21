import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ScrollAnimation from "./ScrollAnimation";

import {
  faLinkedin,
  faGithub,
  faMedium,
} from "@fortawesome/free-brands-svg-icons";

const TextBox = React.memo(() => {
  const medium = (
    <a
      className="AboutIcon"
      href="https://medium.com/@LanceHebert"
      aria-label="Lance Hebert on Medium"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FontAwesomeIcon icon={faMedium} />
    </a>
  );
  const linkedin = (
    <a
      className="AboutIcon"
      href="https://www.linkedin.com/in/lance-hebert/"
      aria-label="Lance Hebert on LinkedIn"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FontAwesomeIcon icon={faLinkedin} />
    </a>
  );
  const github = (
    <a
      className="AboutIcon"
      href="https://github.com/LanceHebert"
      aria-label="Lance Hebert on GitHub"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FontAwesomeIcon icon={faGithub} />
    </a>
  );

  return (
    <div>
      <section className="container " id="resume">
        <div className="AboutBox row ">
          <div className="AboutImg column">
            <div className="row pfpRow">
              <ScrollAnimation className="fade-in-left">
                <img
                  className="pfp layer"
                  src="../images/Lance-Hebert.webp"
                  alt="Lance Hebert Profile"
                />
              </ScrollAnimation>
            </div>
            <div className="row">
              <ScrollAnimation className="fade-in-left">
                <a
                  href="/Lance-Hebert-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="GlowButton">Resume</button>
                </a>
              </ScrollAnimation>
            </div>
          </div>
          <div className="AboutText  column">
            <ScrollAnimation className="fade-in-left">
              <h3 className="AboutTitle">About Me</h3>
            </ScrollAnimation>

            <p className="AboutText">
              <ScrollAnimation className="fade-in-left">
                Hi, I'm Lance Hebert. I speak both "doctor" and "developer." I'm
                a Doctor of Physical Therapy who spent five years treating
                patients, including in home health, before the "Pandemic Pivot"
                took me into software. Today I work in health tech at AlayaCare,
                turning the way care teams actually work into systems that
                support them.
              </ScrollAnimation>
              <br />
              <br />
              <ScrollAnimation className="fade-in-left">
                I like getting to the bottom of how a workflow really runs, then
                making the software fit it: gathering requirements, configuring
                and testing systems, and checking that the data is right before
                anyone relies on it. When something is broken, I'd rather build
                the fix than complain about it. Off-hours you'll find me playing
                ice hockey, experimenting with AI projects, or leveling up in PC
                games.
              </ScrollAnimation>
            </p>

            <div className="SocialsBox column">
              <hr />
              <div>
                <ScrollAnimation className="fade-in">
                  <div>
                    <h2 className="AboutTitle">Socials</h2>
                  </div>
                </ScrollAnimation>
                {/* <div row>
                    <button className="GlowButton">Resume</button>
                    
                    
                  </div> */}
                <ScrollAnimation className="fade-in">
                  <div className="row AboutIcon">
                    {linkedin}
                    {github}
                    {medium}
                  </div>
                </ScrollAnimation>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

export default TextBox;
