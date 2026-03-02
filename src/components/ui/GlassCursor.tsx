"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Glass Orb Custom Cursor
 * 
 * Smooth-following orb with glow effect that expands on interactive elements.
 * Based on certbridge-v2-fixed.html implementation.
 */
export function GlassCursor() {
  const orbRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  
  // Current mouse position
  const mousePos = useRef({ x: 0, y: 0 });
  // Orb position (lerped)
  const orbPos = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    // Initialize positions to center of screen
    mousePos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    orbPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    
    // Track mouse movement - dot follows immediately
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };
    
    // Check if hovering over interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") !== null ||
        target.closest("a") !== null ||
        target.classList.contains("cursor-pointer") ||
        target.style.cursor === "pointer" ||
        window.getComputedStyle(target).cursor === "pointer";
      
      setIsHovering(isInteractive);
    };
    
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    
    // Smooth lerp animation for orb (follows mouse with easing)
    let rafId: number;
    const lerp = () => {
      // Lerp formula: current + (target - current) * factor
      orbPos.current.x += (mousePos.current.x - orbPos.current.x) * 0.13;
      orbPos.current.y += (mousePos.current.y - orbPos.current.y) * 0.13;
      
      if (orbRef.current) {
        orbRef.current.style.left = `${orbPos.current.x}px`;
        orbRef.current.style.top = `${orbPos.current.y}px`;
      }
      
      rafId = requestAnimationFrame(lerp);
    };
    
    lerp();
    
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, []);
  
  return (
    <>
      {/* Glass orb - smooth following with blur */}
      <div
        ref={orbRef}
        className={`fixed pointer-events-none z-[99999] w-9 h-9 rounded-full transition-all duration-200 ${
          isHovering ? "w-[50px] h-[50px]" : ""
        }`}
        style={{
          transform: "translate(-50%, -50%)",
          background: isHovering
            ? "radial-gradient(circle at 33% 33%, rgba(27,153,139,0.35), rgba(92,210,230,0.12))"
            : "radial-gradient(circle at 33% 33%, rgba(184,242,255,0.2), rgba(92,210,230,0.06))",
          backdropFilter: "blur(10px) saturate(160%)",
          border: isHovering
            ? "1px solid rgba(27,153,139,0.65)"
            : "1px solid rgba(92,210,230,0.42)",
          boxShadow: isHovering
            ? "0 0 28px rgba(27,153,139,0.5), 0 0 56px rgba(27,153,139,0.15), inset 0 0 14px rgba(255,255,255,0.1)"
            : "0 0 16px rgba(92,210,230,0.3), 0 0 4px rgba(92,210,230,0.15), inset 0 0 10px rgba(255,255,255,0.06)",
          mixBlendMode: "screen",
        }}
      />
      
      {/* Center dot - follows immediately */}
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[100000] w-1 h-1 rounded-full bg-glow"
        style={{
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 6px #5CD2E6",
        }}
      />
    </>
  );
}
