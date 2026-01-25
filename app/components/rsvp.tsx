"use client"
import Link from "next/link";
import {useState, useRef, useEffect} from 'react';
export default function RSVP() {
    const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

    function runRSVP(){
        const value = textAreaRef.current?.value ?? "";
        console.log("textarea value:", value);
    }
  return (
    <header>
      <h1>Pageflow</h1>
      <textarea ref={textAreaRef}></textarea>
      <button onClick ={runRSVP}>Run</button>
    </header>
  );
}