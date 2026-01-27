"use client";

import { useEffect, useRef, useState, useCallback} from "react";
import styles from "./rsvp.module.css";
import { Zalando_Sans_Expanded } from "next/font/google";
import {ChromePicker, SliderPicker} from 'react-color';
const zalando = Zalando_Sans_Expanded({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
export default function RSVP() {
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const leftSideRef = useRef<HTMLDivElement | null>(null);
  const middleRef = useRef<HTMLDivElement | null>(null);
  const rightSideRef = useRef<HTMLDivElement | null>(null);
  const isRunningRef = useRef(false);
  const currentIndexRef = useRef(0);
  const shouldResetRef = useRef(false); 
  const [isSettingText, setIsSettingText] = useState(true);
  const [wpm, setWpm] = useState<number>(300);
  const [text, setText] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const cancelRef = useRef(false);
  const wpmRef = useRef(300);
  const[words, setWords] = useState<string[]>([]);
  const [showSettings, setShowSettings] = useState(false);
  const [accentColor, setAccentColor] = useState("#e11d48");
  const[formattedTime, setFormattedTime] = useState("0s");
  function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${secs}s`;
  }

  const placeholderText = "readRSVP is a modern RSVP (Rapid Serial Visual Presentation) reader. Enter your text here and click 'Begin' to start reading. Customize your accent appearance in the bottom right corner 'settings.' Bookmark this page for easy access!";
  useEffect(() => {
    renderWord(text.split(" ")[0]);
  }, [isSettingText]);
 
  useEffect(() => {
    wpmRef.current = wpm;
    const timeInSeconds = (words.length / wpm) * 60;
    setFormattedTime(formatTime(timeInSeconds));
  }, [wpm]);
  useEffect(() => {
    const timeInSeconds = (words.length / wpm) * 60;
    setFormattedTime(formatTime(timeInSeconds));
  },[words]);

  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);
  useEffect(() => {
    const savedColor = localStorage.getItem('accentColor');
    if (savedColor) {
      setAccentColor(savedColor);
    }
  }, []);
  useEffect(() => {
  document.documentElement.style.setProperty('--accent', accentColor);
    localStorage.setItem('accentColor', accentColor);
  }, [accentColor]);
 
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

  function containsPunctuation(inputString: string): boolean {
    const regex = /[,\.;:]/;
    return regex.test(inputString);
  }
  function sleep(ms: number) {
    return new Promise<void>((resolve) => setTimeout(resolve, ms));
  }

  const runRSVP = useCallback(async () => {
    if (isRunningRef.current) {
      cancelRef.current = true;
      isRunningRef.current = false;
      setIsRunning(false);
      return;
    }

    cancelRef.current = false;
    isRunningRef.current = true;
    setIsRunning(true);

    try {
      if (currentIndexRef.current === 0) {
        const value: string = text.trim() || placeholderText;
        const newWords = value.split(/\s+/).filter(Boolean);
        setWords(newWords);
      }

      const wordsToUse =
        currentIndexRef.current === 0
          ? (text.trim() || placeholderText).split(/\s+/).filter(Boolean)
          : words;

      for (let i = currentIndexRef.current; i < wordsToUse.length; i++) {
        if (cancelRef.current) {
          currentIndexRef.current = shouldResetRef.current ? 0 : i;
          break;
        }

        const msPerWord = 60000 / Math.max(1, wpmRef.current);
        const delay = containsPunctuation(wordsToUse[i]) ? msPerWord * 1.5 : msPerWord;

        renderWord(wordsToUse[i]);
        await sleep(delay);

        if (i === wordsToUse.length - 1) {
          currentIndexRef.current = 0;
        }
      }
    } finally {
      shouldResetRef.current = false; 
      cancelRef.current = false;
      isRunningRef.current = false;
      setIsRunning(false);
    }
  }, [text, placeholderText, words]);

  const runRSVPRef = useRef(runRSVP);
    useEffect(() => {
    runRSVPRef.current = runRSVP;
  }, [runRSVP]);
  function stopRSVP() {
    shouldResetRef.current = true;      // mark restart intent
    cancelRef.current = true;
    isRunningRef.current = false;
    setIsRunning(false);
    currentIndexRef.current = 0;

    const first = (text.trim() || placeholderText).split(/\s+/).filter(Boolean)[0] ?? "";
    if (first) renderWord(first);
  }
  
  // stop playback if component unmounts
  useEffect(() => {
    return () => {
      cancelRef.current = true;
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName)) return;

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          setWpm((prev) => Math.min(prev + 25, 1200));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setWpm((prev) => Math.max(prev - 25, 60));
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          stopRSVP();
          break;
        case ' ':
        case 'Space':
        case 'Spacebar':
          if (e.repeat) return; 
          e.preventDefault();
          runRSVPRef.current?.();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyPress, { capture: true } as any);
  }, []);

  return (
      <div className={styles.container}>
      {isSettingText &&(
        <>
             <textarea ref={textAreaRef} value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholderText} className={`${styles.textarea} ${zalando.className}`} />
          <div className={styles.controls}>
            <button className={`${styles.button} ${styles.buttonPrimary} ${zalando.className}`} onClick={() => {
  setIsSettingText(false);
  const timeInSeconds = (words.length / wpm) * 60;
  setFormattedTime(formatTime(timeInSeconds));
}}>Begin</button>
          </div>
        </>
    

      )}
     
     {!isSettingText &&(
      <>
      <div className={styles.wordCount}>{words.length} words ({formattedTime})</div>
       <div className={styles.textDisplay}>
        <div ref={leftSideRef} className={styles.left} id="left-side"></div>
        <div className={styles.pivot} aria-hidden="true">
          <div ref={middleRef} className={styles.middle} id="middle"></div>
        </div>
        <div ref={rightSideRef} className={styles.right} id="right-side"></div>
      </div>
      
      <div className={styles.controls}>
        <button
          onMouseDown={(e) => e.preventDefault()}
          onClick={runRSVP}
          // disabled={isRunning}
          className={`${styles.button} ${styles.buttonPrimary} ${zalando.className}`}
        >
          {isRunning ? "Pause" : "Run"}
        </button>

        <button
          onMouseDown={(e) => e.preventDefault()}
          onClick={stopRSVP}
          disabled={!isRunning}
          className={`${styles.button} ${zalando.className}`}
        >
          Restart
        </button>
        <button
          onClick={()=> setIsSettingText(true)}
          className={`${styles.button} ${styles.buttonPrimary} ${zalando.className}`}
        >
          New Text
        </button>

        <label className={styles.wpm}>
          WPM: <strong>{wpm}</strong>
          <input
            className={styles.slider}
            type="range"
            min={60}
            max={1200}
            step={10}
            value={wpm}
            onChange={(e) => setWpm(Number(e.target.value))}
          />
        </label>
      </div>
   
        <div className={styles.controlDisplay}>
        <div className={styles.arrowKeys}>
           <i className={`fa-solid fa-plus-minus ${styles.plusMinus}`}></i> 25 wpm
          <i className={`fa-solid fa-sort ${styles.arrowKey}`}></i>
           arrow keys
        </div>
        <div className={styles.arrowKeys}>
           pause/resume
          <i className={`fa-solid fa-keyboard ${styles.arrowKey}`}></i>
           space bar
        </div>
        <div className={styles.arrowKeys}>
           restart
          <b className={` ${styles.arrowKey}`}>R</b>
            key
        </div>

        <div className={styles.spaceBar}>

        </div>
        </div>
      </>
       
     )}
      
      <div className={styles["footer"]}> <button className={`${styles.footerButton} ${zalando.className}`} onClick={() => setShowSettings(true)}>settings</button></div>

      {showSettings && (
        <div className={styles.settingsOverlay} onClick={() => setShowSettings(false)}>
          <div className={styles.settingsModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.settingsHeader}>
              <h2 className={zalando.className}>Settings</h2>
              <button className={styles.closeButton} onClick={() => setShowSettings(false)}>✕</button>
            </div>
            
            <div className={styles.settingsContent}>
              <div className={styles.colorPickerSection}>
                <label className={zalando.className}>Accent Color</label>
                <ChromePicker 
                  color={accentColor} 
                  onChange={(color) => setAccentColor(color.hex)}
                  disableAlpha={true}
                />
                <button 
                  className={`${styles.restoreButton} ${zalando.className}`}
                  onClick={() => setAccentColor("#e11d48")}
                >
                  Restore Default
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}