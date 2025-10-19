import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("about/aboutImage.png")}
          alt="Me sitting with a laptop"
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/cursorIcon.png")} alt="Cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>SAP EWM Consultant</h3>
              <p>
              Skilled in configuring and executing end-to-end warehouse processes such as inbound, outbound and internal-warehouse movements
              to streamline supply chain operations.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/serverIcon.png")} alt="Server icon" />
            <div className={styles.aboutItemText}>
              <h3>Full Stack Development</h3>
              <p>
               Proficient in Java Full Stack Development – Experienced in designing and developing scalable applications
               using Spring Boot (backend) and React (frontend), with expertise in Microservices architecture, 
               database integration, and cloud deployment.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/cursorIcon.png")} alt="UI icon" />
            <div className={styles.aboutItemText}>
              <h3>Cloud Deployment</h3>
              <p>
                Skilled in Cloud & DevOps Technologies – Proficient in Docker, Kubernetes, AWS Cloud Services,
                and SAP S/4HANA Public Cloud, with hands-on experience in containerization, CI/CD pipelines, and scalable cloud deployments.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/serverIcon.png")} alt="Server icon" />
            <div className={styles.aboutItemText}>
              <h3>Artifical Intellgence</h3>
              <p>
               Experienced in Artificial Intelligence – Skilled in Large Language Models (LLMs), Generative AI, and Machine Learning techniques, 
               with hands-on expertise in building intelligent solutions that enhance automation, decision-making, and user experience, 
               while seamlessly integrating AI capabilities into web applications.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
