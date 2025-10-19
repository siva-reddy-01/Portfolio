import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Venkata Siva Durga Reddy Peddireddy</h1>
        <p className={styles.description}>
          I'm a SAP EWM Functional Consultant with one year of experience in SAP EWM and one year of experience in Java full-stack development, including AWS cloud services.
        </p>
        <a href="mailto:pvsdr01@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
