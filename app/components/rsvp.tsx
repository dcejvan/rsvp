"use client"
import Link from "next/link";
import {useState, useRef, useEffect} from 'react';
export default function RSVP() {
    const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

    function runRSVP(){
        const value: string = textAreaRef.current?.value ?? "";
        let words: string[] = value.split(" ");
    }
  return (
    <header>
      <h1>Pageflow</h1>
      <textarea ref={textAreaRef}></textarea>
      <button onClick ={runRSVP}>Run</button>
    </header>
  );
}