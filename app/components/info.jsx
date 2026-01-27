import styles from './info.module.css';
import React from 'react';

export default function Info() {
    return (
        <>
            <div className={styles.infoContainer}>
                <div className={styles["info-left-side"]}>
                    <div className={styles["header-text-container"]}>
                        <div className={styles["decoration-header-box"]}></div>
                        <h1 className={styles["decoration-header-title"]}>readRSVP</h1>
                        <div className={styles["decoration-header-box"]}></div>
                    </div>
                    <div className={styles.textContent}>
                        <div className={styles.textBlock}>
                            <p className={styles.paragraph}>
                            ..is a simple reading application that uses the RSVP (Rapid Serial Visual Presentation) technique. i got inspired by <a href="https://youtu.be/NdKcDPBQ-Lw?si=u1JbjDChzS9A506P" target="_blank" rel="noopener noreferrer" className={styles["accentt"]}>this video</a>, and wanted to create a version i could use.
                            </p>
                            <p className={styles.paragraph}>
                            easily change how fast you would like to read using the Words Per Minute (WPM) slider. if you don't wish to use your mouse, use your arrow keys to change your speed, and your space bar to pause and resume reading. customize how you want Pageflow to look by accessing the settings!
                            </p>
                        </div>
                        
                    </div>
                </div>
                <div className={styles["info-right-side"]}>
                    <div className={styles["right-container"]}>
                        <div className={styles["decoration-container"]}>
                            <div className={styles["decoration-header-box"]}></div>
                            <div className={styles["decoration-header-box"]}></div>
                            <div className={styles["decoration-header-box"]}></div>
                        </div>
                        <div className={styles["technology"]}>built using <span className={styles["accentt"]}>Next.js</span></div>
                        <div className={styles["personal-statement"]}>
                            <p className={styles.paragraph}>
                            this project was quickly put together, and more features are planned </p>
                            <p className={styles.paragraph}>
                             if you have any suggestions, feel free to join the community!
                            </p>
                        </div>
                        <div className={styles["icons"]}>
                            <a href=""><i className={`fa-brands fa-discord ${styles["discord-icon"]}`}></i></a>
                            <a href="https://github.com/dcejvan/rsvp" target="_blank" rel="noopener noreferrer"><i className={`fa-brands fa-square-github ${styles["discord-icon"]}`}></i></a>
                        </div>
                    </div>
                </div>


               
            </div>

        </>
    )};