"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./rsvp.module.css";
export default function RSVP() {
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const leftSideRef = useRef<HTMLDivElement | null>(null);
  const middleRef = useRef<HTMLDivElement | null>(null);
  const rightSideRef = useRef<HTMLDivElement | null>(null);

  const [isSettingText, setIsSettingText] = useState(true);
  const [wpm, setWpm] = useState<number>(300);
  const [isRunning, setIsRunning] = useState(false);
  const cancelRef = useRef(false);

  useEffect(() => {
    renderWord("RSVP");
  }, []);
 
  function determineMiddleIndex(word: string): number {
    const len = word.length;
    if (len <= 1) return 0;
    const idx = Math.round(len * 0.35);
    return Math.max(0, Math.min(len - 1, idx));
  }


  function renderWord(word: string) {
    const middleIndex: number = determineMiddleIndex(word);
    const left: string = word.slice(0, middleIndex);
    const middle: string = word.slice(middleIndex, middleIndex + 1);
    const right: string = word.slice(middleIndex + 1);

    if (leftSideRef.current) leftSideRef.current.textContent = left;
    if (middleRef.current) middleRef.current.textContent = middle;
    if (rightSideRef.current) rightSideRef.current.textContent = right;
  }

  function sleep(ms: number) {
    return new Promise<void>((resolve) => setTimeout(resolve, ms));
  }

  async function runRSVP() {
    if (isRunning) return;

    cancelRef.current = false;
    setIsRunning(true);

    try {
      const value: string = textAreaRef.current?.value ?? "";
      const words: string[] = value.split(/\s+/).filter(Boolean);

      const msPerWord = 60000 / Math.max(1, wpm);

      for (const word of words) {
        if (cancelRef.current) break;
        renderWord(word);
        await sleep(msPerWord);
      }
    } finally {
      setIsRunning(false);
    }
  }

  function stopRSVP() {
    cancelRef.current = true;
    setIsRunning(false);
  }
  
  // stop playback if component unmounts
  useEffect(() => {
    return () => {
      cancelRef.current = true;
    };
  }, []);

  return (
      <div className={styles.container}>
      <textarea ref={textAreaRef} className={styles.textarea} />

      

      <div className={styles.textDisplay}>
        <div ref={leftSideRef} className={styles.left} id="left-side"></div>
        <div ref={middleRef} className={styles.middle} id="middle"></div>
        <div ref={rightSideRef} className={styles.right} id="right-side"></div>
      </div>

      <div className={styles.controls}>
        <button
          onClick={runRSVP}
          disabled={isRunning}
          className={`${styles.button} ${styles.buttonPrimary}`}
        >
          Run
        </button>

        <button
          onClick={stopRSVP}
          disabled={!isRunning}
          className={styles.button}
        >
          Stop
        </button>

        <label className={styles.wpm}>
          WPM: <strong>{wpm}</strong>
          <input
            className={styles.slider}
            type="range"
            min={60}
            max={1000}
            step={10}
            value={wpm}
            onChange={(e) => setWpm(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}