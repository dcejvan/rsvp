import Link from "next/link";
import styles from './header.module.css';
export default function Header() {
  return (
    <header className={styles["header-container"]}>
      <div className={styles["header-text-container"]}>
          <div className={styles["decoration-header-box"]}></div>
          <h1 className={styles["decoration-header-title"]}>readRSVP</h1>
          <div className={styles["decoration-header-box"]}></div>
      </div>
    
      {/* <<Link href="/about">About</Link>> */}
      <div className={styles["website-description"]}>modern RSVP Reader</div>
    </header>
  );
}