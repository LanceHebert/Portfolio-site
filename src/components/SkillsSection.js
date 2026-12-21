import { Parallax } from "react-parallax";
import StarSynth from "../images/starssynth.webp";
import React from "react";
import ScrollAnimation from "./ScrollAnimation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faDatabase,
  faDiagramProject,
  faHouseMedical,
  faListCheck,
  faNotesMedical,
} from "@fortawesome/free-solid-svg-icons";

const SkillsSection = React.memo(() => (
  <Parallax className="image" bgImage={StarSynth} strength={800} lazy>
    <div className="AboutTitle section-header" id="skills">
      <span className="img-txt">Core Skills</span>
    </div>

    <div className="row1-container">
      <ScrollAnimation className="fade-in">
        <div className="box box-down cyan">
          <h2 className="cardTitle">Healthcare</h2>
          <p className="cardText">
            Home health operations, PDGM, plans of care, clinical documentation,
            scheduling workflows, patient outcomes reporting, HIPAA
          </p>
          <div className="skillIcons">
            <FontAwesomeIcon className="skillIcon" icon={faHouseMedical} />
            <FontAwesomeIcon className="skillIcon" icon={faNotesMedical} />
            <FontAwesomeIcon className="skillIcon" icon={faCalendarCheck} />
          </div>
        </div>
      </ScrollAnimation>
      <ScrollAnimation className="fade-in">
        <div className="box red">
          <h2 className="cardTitle">Systems &amp; Implementation</h2>
          <p className="cardText">
            Workflow and forms configuration, requirements gathering, UAT and
            testing, data mapping and validation, payroll export setup, user
            training and documentation
          </p>
          <div className="skillIcons">
            <FontAwesomeIcon className="skillIcon" icon={faDiagramProject} />
            <FontAwesomeIcon className="skillIcon" icon={faListCheck} />
            <FontAwesomeIcon className="skillIcon" icon={faDatabase} />
          </div>
        </div>
      </ScrollAnimation>
      <ScrollAnimation className="fade-in">
        <div className="box box-down blue">
          <h2 className="cardTitle">Technical</h2>
          <p className="cardText">
            SQL, REST APIs, Postman, CSV and JSON, JavaScript, Ruby on Rails,
            React, HTML/CSS, Contentful, WCAG 2.1 accessibility
          </p>
          <div className="skillIcons">
            <img
              className="skillIcon"
              loading="lazy"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg"
              alt=""
            />
            <img
              className="skillIcon"
              loading="lazy"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/rails/rails-original-wordmark.svg"
              alt=""
            />
            <img
              className="skillIcon"
              loading="lazy"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg"
              alt=""
            />
            <img
              className="skillIcon"
              loading="lazy"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg"
              alt=""
            />
            <img
              className="skillIcon"
              loading="lazy"
              src="https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg"
              alt=""
            />
            <img
              className="skillIcon"
              loading="lazy"
              src="/images/Contentful_logo.svg"
              alt=""
            />
          </div>
        </div>
      </ScrollAnimation>
    </div>
    <ScrollAnimation className="fade-in">
      <div className="row2-container">
        <div className="box orange">
          <h2 className="cardTitle">Tools</h2>
          <p className="cardText">
            Jira, Confluence, Asana, Excel, Google Workspace, Git
          </p>
          <div className="skillIcons">
            <img
              className="skillIcon"
              loading="lazy"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/jira/jira-original.svg"
              alt=""
            />
            <img
              className="skillIcon"
              loading="lazy"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/confluence/confluence-original.svg"
              alt=""
            />
            <img
              className="skillIcon"
              loading="lazy"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg"
              alt=""
            />
          </div>
        </div>
      </div>
    </ScrollAnimation>
    <footer>
      <p className="attribution">Design inspired by Jared Parsons.</p>
    </footer>

    {/* </div> */}
  </Parallax>
));

export default SkillsSection;
