import React, { useState } from "react";
import { about, recruiter_bento } from "../data";
import { about_es, recruiter_bento_es } from "../data_es";
import { About } from "./About";
import Clients from "./Clients";
import Skills from "./Skills";
import Certificates from "./Certificates";
import Resumes from "./Resumes";
import { useLanguage } from "../LanguageContext";

export default function Profile() {
  const [activeContainer, setActiveContainer] = useState(null);
  const { language, t } = useLanguage();

  const showContainer = (componentName) => (e) => {
    e.preventDefault();
    setActiveContainer((current) =>
      current === componentName ? null : componentName
    );
  };

  const aboutData = language === "en" ? about : about_es;
  const bento = language === "en" ? recruiter_bento : recruiter_bento_es;

  return (
    <section id='profile' className='profile section-wrapper'>
      <div className='content-box'>
        <h2 className='section-title' id='profile-title'>
          {t("profile")}
        </h2>

        {/* 2-Column Profile layout: Bio Lead & Story (Left) + Photo Card (Right) */}
        {aboutData.map((info) => (
          <div key={info.name} className='profile-two-col'>
            {/* Left Column: Lead paragraph & Secondary story */}
            <div className='profile-col-left'>
              <p
                className='profile-lead-text'
                dangerouslySetInnerHTML={{
                  __html: info.bio_lead || info.bio_excerpt,
                }}
              />
              <p
                className='profile-about-text'
                dangerouslySetInnerHTML={{
                  __html: info.bio_story || info.bio,
                }}
              />
            </div>

            {/* Right Column: Photo Card with Role & Location */}
            <div className='profile-col-right'>
              <div className='profile-photo-card'>
                <div className='profile-photo-wrapper'>
                  <img
                    src={info.imagePic}
                    alt={info.name}
                    className='profile-photo-img'
                    width='400'
                    height='400'
                    loading='lazy'
                  />
                </div>
                <div className='profile-photo-meta'>
                  <h3 className='profile-photo-role'>{info.profession}</h3>
                  <span className='profile-photo-location'>
                    <span className='profile-photo-dot' aria-hidden='true'></span>
                    {info.text}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Recruiter Bento Grid */}
        <div className='recruiter-bento-wrapper'>
          <h3 className='profile-skills-title'>{bento.eyebrow}</h3>
          <div className='recruiter-bento'>
            <article className='bento-card bento-card--wide'>
              <div className='bento-status-row'>
                <span className='bento-status-pill'>
                  <span className='profile-photo-dot' aria-hidden='true'></span>
                  {bento.status}
                </span>
              </div>
              <h4 className='bento-card-title'>{bento.targetTitle}</h4>
              <p className='bento-card-text'>{bento.targetDescription}</p>
              <div className='bento-tags'>
                {bento.roles.map((role) => (
                  <span key={role} className='bento-tag bento-tag--accent'>
                    {role}
                  </span>
                ))}
              </div>
            </article>

            <article className='bento-card bento-card--metrics'>
              <div className='bento-metrics-grid'>
                {bento.metrics.map((metric) => (
                  <div key={metric.label} className='bento-metric-item'>
                    <span className='bento-metric-value'>{metric.value}</span>
                    <span className='bento-metric-label'>{metric.label}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className='bento-card bento-card--half'>
              <h4 className='bento-card-title'>{bento.valueTitle}</h4>
              <p className='bento-card-text'>{bento.valueDescription}</p>
            </article>

            <article className='bento-card bento-card--half'>
              <h4 className='bento-card-title'>{bento.stackTitle}</h4>
              <div className='bento-tags'>
                {bento.stackTags.map((tag) => (
                  <span key={tag} className='bento-tag'>
                    {tag}
                  </span>
                ))}
              </div>
              <p className='bento-meta-foot'>{bento.languages}</p>
            </article>
          </div>
        </div>

        {/* Skills */}
        <div className='profile-skills'>
          <h3 className='profile-skills-title'>{t("skills")}</h3>
          <Skills />
        </div>

        {/* Expandable accordion tabs */}
        <div className='about-experience'>
          <ul className='profile-about-links-list'>
            <li>
              <button
                onClick={showContainer("About")}
                className={
                  activeContainer === "About" ? "expands-container-active" : ""
                }
              >
                {t("experience")}
              </button>
              {activeContainer === "About" && (
                <div className='experience active'>
                  <About key='about-panel' />
                </div>
              )}
            </li>
            <li>
              <button
                onClick={showContainer("Clients")}
                className={
                  activeContainer === "Clients"
                    ? "expands-container-active"
                    : ""
                }
              >
                {t("collaborations")}
              </button>
              {activeContainer === "Clients" && (
                <div className='experience active'>
                  <Clients key='clients-panel' />
                </div>
              )}
            </li>
            <li>
              <button
                onClick={showContainer("Certificates")}
                className={
                  activeContainer === "Certificates"
                    ? "expands-container-active"
                    : ""
                }
              >
                {t("certificates")}
              </button>
              {activeContainer === "Certificates" && (
                <div className='experience active'>
                  <Certificates key='certs-panel' />
                </div>
              )}
            </li>
            <li>
              <button
                onClick={showContainer("Resumes")}
                className={
                  activeContainer === "Resumes"
                    ? "expands-container-active"
                    : ""
                }
              >
                {t("resume")}
              </button>
              {activeContainer === "Resumes" && (
                <div className='experience active'>
                  <Resumes key='resumes-panel' />
                </div>
              )}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
