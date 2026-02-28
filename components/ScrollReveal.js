import React, { useEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/ScrollReveal.css";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({
  text = "",
  start = "top bottom",
  end = "bottom top",
  scrub = true,           // true or a number (e.g. 0.3) to smooth
  enableBlur = true,
  className = ""
}) {
  const containerRef = useRef(null);
  const wordsRef = useRef([]);

  // split text into letters but preserve whitespace; used for letter-by-letter wipe reveal
  const splitted = useMemo(() => {
    const parts = (typeof text === "string" ? text : "").split(/(\s+)/);
    wordsRef.current = []; // reset
    return parts.map((part, i) => {
      if (/^\s+$/.test(part)) return <span key={i} className="space">{part}</span>;
      return (
        <span
          key={i}
          className="sh-word"
          ref={(el) => {
            wordsRef.current.push(el);
          }}
        >
          {part.split('').map((char, charIndex) => (
            <span key={charIndex} className="sh-letter">
              {char}
            </span>
          ))}
        </span>
      );
    });
  }, [text]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Get all letter elements
    const letters = el.querySelectorAll('.sh-letter');
    if (!letters.length) return;

    // Set initial state: grayish, low opacity, light font weight
    gsap.set(letters, { 
      color: '#9ca3af', // grayish color
      opacity: 0.3,
      fontWeight: 300, // light initial weight
      willChange: 'color, opacity, font-weight'
    });

    // Create letter-by-letter wipe reveal animation with dynamic font weight
    const wipeTween = gsap.to(letters, {
      color: '#1f2937', // deeper dark color
      opacity: 1,
      fontWeight: 600, // bold final weight
      stagger: 0.008, // slightly faster stagger for more fluidity
      ease: "power2.out", // smooth easing for fluidity
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: 0.5, // slight smoothing for fluid scroll sync
      }
    });

    return () => {
      // cleanup all ScrollTrigger instances created for this component
      ScrollTrigger.getAll().forEach((t) => t.kill());
      wipeTween && wipeTween.kill();
    };
  }, [start, end, scrub, enableBlur, splitted]);

  return (
    <div ref={containerRef} className={`sh-container ${className}`}>
      {/* base muted layer (visible all the time) */}
      <div className="sh-text sh-base">
        {splitted}
      </div>
    </div>
  );
}
