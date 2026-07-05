/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { useInView, motion, useMotionValue, useTransform, animate } from 'motion/react';

/**
 * Premium CountUp Odometer component
 */
export function CountUp({ 
  value, 
  suffix = '', 
  decimals = 0, 
  duration = 2 
}: { 
  value: number; 
  suffix?: string; 
  decimals?: number; 
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    return latest.toFixed(decimals);
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: duration,
        ease: [0.16, 1, 0.3, 1],
      });
      return () => controls.stop();
    }
  }, [isInView, count, value, duration, decimals]);

  return (
    <span ref={ref} className="font-display font-bold">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </span>
  );
}

/**
 * 3D Mouse Perspective Tilt wrapper
 */
export function Card3DTilt({ children, className = '', ...props }: { children: React.ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate normalized coords between -0.5 and 0.5
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;
    
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative select-none ${className}`}
      style={{ perspective: 1000 }}
      {...props}
    >
      <motion.div
        animate={{
          rotateY: isHovered ? coords.x * 12 : 0,
          rotateX: isHovered ? -coords.y * 12 : 0,
          scale: isHovered ? 1.015 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
        {/* Subtle reflection overlay */}
        {isHovered && (
          <div 
            className="absolute inset-0 pointer-events-none rounded-[inherit] mix-blend-overlay opacity-30 bg-gradient-to-tr from-transparent via-white/20 to-white/40"
            style={{
              transform: 'translateZ(1px)',
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Dynamic Aurora background mesh gradient
 */
export function AuroraBackground() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden bg-[#FAFAFB] pointer-events-none">
      {/* Geometrical matrix/grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] opacity-100"></div>
      
      {/* Liquid fluid orbs */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-soft-blue/20 to-transparent blur-[130px]"
      />

      <motion.div
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-40 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-luxury-gold/15 to-transparent blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 30, -20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] rounded-full bg-gradient-to-t from-blue-100/35 to-transparent blur-[140px]"
      />
    </div>
  );
}

/**
 * Premium custom cursor glow and spotlight tracking context
 */
export function CursorGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Check if device is desktop
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Track when hovering over clickable elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkIsMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Smooth lagging effect for the outer ring
  useEffect(() => {
    if (isMobile) return;
    let animationFrameId: number;
    
    const updateTrail = () => {
      setTrailPosition(prev => {
        const dx = mousePosition.x - prev.x;
        const dy = mousePosition.y - prev.y;
        // Ease speed
        const speed = 0.16;
        return {
          x: prev.x + dx * speed,
          y: prev.y + dy * speed
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };
    
    animationFrameId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePosition, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Precise dynamic dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-premium-navy rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 5,
          y: mousePosition.y - 5,
          scale: isHovered ? 1.8 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
      {/* Smooth lagging glass-spot ring */}
      <div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 border border-premium-navy/20 flex items-center justify-center transition-all duration-300"
        style={{
          width: isHovered ? '64px' : '36px',
          height: isHovered ? '64px' : '36px',
          transform: `translate(${trailPosition.x - (isHovered ? 32 : 18)}px, ${trailPosition.y - (isHovered ? 32 : 18)}px)`,
          backgroundColor: isHovered ? 'rgba(58, 134, 200, 0.08)' : 'rgba(255, 255, 255, 0.05)',
          backdropFilter: isHovered ? 'blur(1px)' : 'none',
          boxShadow: isHovered ? '0 0 16px rgba(58, 134, 200, 0.15)' : 'none',
        }}
      />
    </>
  );
}

/**
 * Scroll Progress Bar
 */
export function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2.5px] bg-gray-100/40 z-[999] pointer-events-none">
      <motion.div 
        className="h-full bg-gradient-to-r from-soft-blue via-premium-navy to-luxury-gold" 
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}

/**
 * Smooth Scroll Reveal Component
 * Fades up, blurs in, with custom stagger, once in view.
 * Configured precisely for 700ms duration and 80ms default stagger.
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.7, // 700ms
  staggerChildren = 0.08, // 80ms
  yOffset = 24,
  blurAmount = "8px",
  className = "",
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  staggerChildren?: number;
  yOffset?: number;
  blurAmount?: string;
  className?: string;
  once?: boolean;
  key?: any;
}) {
  const containerVariants = {
    hidden: {
      opacity: 0,
      y: yOffset,
      filter: `blur(${blurAmount})`,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: duration,
        ease: [0.16, 1, 0.3, 1], // Custom premium easeOut
        delay: delay,
        staggerChildren: staggerChildren,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: once, margin: "-100px" }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll Reveal Item for staggered lists
 */
export function ScrollRevealItem({
  children,
  yOffset = 24,
  blurAmount = "8px",
  className = "",
}: {
  children: React.ReactNode;
  yOffset?: number;
  blurAmount?: string;
  className?: string;
  key?: any;
}) {
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: yOffset,
      filter: `blur(${blurAmount})`,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.7, // 700ms
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}


