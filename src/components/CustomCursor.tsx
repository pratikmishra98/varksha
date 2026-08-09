'use client';
import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let animationFrameId: number;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      const target = e.target as HTMLElement;
      
      const serviceCard = target.closest('.service-card');
      const workItem = target.closest('.work-item');

      if (serviceCard || workItem) {
        cursor.classList.add('active');
        // Add morphic glass effect if hovering over the arrow, or text inside the card
        const isArrow = target.closest('.service-hover-arrow');
        const isText = ['H3', 'H4', 'P', 'SPAN', 'A'].includes(target.tagName);
        if (isArrow || isText) {
          cursor.classList.add('hovering');
        } else {
          cursor.classList.remove('hovering');
        }
      } else {
        cursor.classList.remove('active');
        cursor.classList.remove('hovering');
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    const loop = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      animationFrameId = requestAnimationFrame(loop);
    };
    
    animationFrameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef}></div>
  );
}
