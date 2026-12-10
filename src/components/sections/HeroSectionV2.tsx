'use client';

import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { AlertTriangle, Code2, Sparkles, Zap, ChevronDown, Laptop, Rocket, CheckCircle, Users, Brain } from 'lucide-react';
import Link from 'next/link';
import { AnimatedCodeScreen } from '@/components/ui/AnimatedCodeScreen';

// Story phases
type StoryPhase = 'problem' | 'frustration' | 'realization' | 'solution' | 'expertise' | 'results';

const STORY_TEXTS = {
  problem: "You tried ChatGPT, Claude Code, CoPilot, Bolt, Bubble, Lovable.",
  frustration: "The AI promised a full app. You got broken fragments.",
  realization: "AI tools are powerful. BUT, in our hands.",
  solution: "We speak AI fluently.",
  expertise: "Experience AI's speed.",
  results: "From concept to deployment in days, not months."
};

export default function HeroSectionV2() {
  const [currentPhase, setCurrentPhase] = useState<StoryPhase>('problem');
  const [showCodeScreen, setShowCodeScreen] = useState(false);
  const [problemTypedText, setProblemTypedText] = useState('');
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scroll-based animation refs and values
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Calculate the upward movement of the code screen
  // It should move up based on scroll, but only after the final phase
  const codeScreenY = useTransform(
    scrollY,
    [0, 600], // Scroll range - increased for smoother transition
    [0, -700] // Movement range (negative for upward) - moves up to cover the content above
  );

  // Optional: Add opacity fade for the text/CTA when code screen covers them
  const contentOpacity = useTransform(
    scrollY,
    [300, 500],
    [1, 0]
  );

  // Dynamically adjust the container's margin/padding to prevent blank space
  const containerMargin = useTransform(
    scrollY,
    [0, 600],
    [0, -700] // Negative margin to pull up the content below
  );

  // Control navbar appearance based on code screen position
  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      // Show navbar when code screen reaches near the top (around 500px scroll)
      setShowNavbar(latest > 500);
    });

    return () => unsubscribe();
  }, [scrollY]);

  // Reset scroll position on mount/refresh
  useEffect(() => {
    // Force scroll to top on component mount (page refresh)
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  // Handle video autoplay - Safari compatible with Low Power Mode detection
  useEffect(() => {
    if (videoRef.current) {
      const video = videoRef.current;
      let hasUserInteracted = false;

      // Add event listeners for debugging
      video.addEventListener('loadstart', () => console.log('Video: loadstart'));
      video.addEventListener('loadeddata', () => console.log('Video: loadeddata'));
      video.addEventListener('canplay', () => console.log('Video: canplay'));
      video.addEventListener('playing', () => console.log('Video: playing'));
      video.addEventListener('pause', () => console.log('Video: paused'));
      video.addEventListener('error', (e) => console.log('Video: error', e));

      // Safari-compatible autoplay function
      const playVideo = async () => {
        try {
          // Ensure video is muted (required for autoplay)
          video.muted = true;
          video.defaultMuted = true;

          // For Safari, we need to set the playsinline attribute
          video.setAttribute('playsinline', 'true');
          video.setAttribute('webkit-playsinline', 'true');

          // Use a timeout to avoid immediate play attempts that Safari blocks
          await new Promise(resolve => setTimeout(resolve, 100));

          // Try to play
          const playPromise = video.play();

          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                console.log('Video: playback started successfully');
              })
              .catch((error) => {
                console.log('Video: autoplay blocked by Safari', error.name);
                // Don't hide the video, just show with poster
                // Safari will show the poster image automatically
              });
          }
        } catch (error) {
          console.log('Video: playback error', error);
        }
      };

      // Detect Safari
      const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

      // For Safari, we need to wait for ACTIVE user interaction (click/touch, not scroll)
      if (isSafari) {
        // Show a play button or wait for any interaction
        const handleFirstInteraction = () => {
          if (!hasUserInteracted) {
            hasUserInteracted = true;
            console.log('User interaction detected, attempting video play');
            playVideo();
          }
        };

        // Listen for ACTIVE user interactions only (Safari doesn't accept scroll as valid interaction for autoplay)
        document.addEventListener('click', handleFirstInteraction);
        document.addEventListener('touchstart', handleFirstInteraction);
        // Removed scroll listener as Safari doesn't consider it a valid user gesture for autoplay

        // Also try to play when metadata is loaded (might work on desktop Safari)
        video.addEventListener('loadedmetadata', () => {
          if (!hasUserInteracted) {
            playVideo();
          }
        }, { once: true });

        return () => {
          document.removeEventListener('click', handleFirstInteraction);
          document.removeEventListener('touchstart', handleFirstInteraction);
        };
      } else {
        // For non-Safari browsers, try immediate autoplay
        if (video.readyState >= 2) {
          playVideo();
        } else {
          video.addEventListener('loadedmetadata', playVideo, { once: true });
        }
      }
    }
  }, []);

  // Story progression
  useEffect(() => {
    const timeline = [
      { phase: 'problem' as StoryPhase, duration: 7000 }, // Extended further for slower typewriter
      { phase: 'frustration' as StoryPhase, duration: 5000 }, // Extended to give more impact
      { phase: 'realization' as StoryPhase, duration: 8500 }, // Maximum time for the key insight
      { phase: 'solution' as StoryPhase, duration: 4000 }, // Extended to let message sink in
      { phase: 'expertise' as StoryPhase, duration: 2500 },
      { phase: 'results' as StoryPhase, duration: Infinity }
    ];

    let currentIndex = 0;
    let timeoutId: NodeJS.Timeout;

    const progressStory = () => {
      if (currentIndex < timeline.length) {
        const { phase, duration } = timeline[currentIndex];
        setCurrentPhase(phase);

        if (phase === 'expertise') {
          setShowCodeScreen(true);
        }

        if (phase === 'results') {
          setShowScrollIndicator(true);
        }

        if (duration !== Infinity) {
          timeoutId = setTimeout(() => {
            currentIndex++;
            progressStory();
          }, duration);
        }
      }
    };

    progressStory();

    return () => clearTimeout(timeoutId);
  }, []);

  // Set problem text immediately (no typewriter)
  useEffect(() => {
    if (currentPhase === 'problem') {
      setProblemTypedText(STORY_TEXTS.problem);
    }
  }, [currentPhase]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-visible">
      {/* Video Background with Fallback */}
      <div className="absolute inset-0 z-0">
        {/* Fallback Image (lowest layer) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: 'url(/videos/inzint-hero.webp)' }}
        />

        {/* Video Background (on top of fallback image) */}
        <video
          ref={videoRef}
          autoPlay={true}
          muted={true}
          loop={true}
          playsInline={true}
          preload="auto"
          poster="/videos/inzint-hero.webp"
          className="absolute inset-0 w-full h-full object-cover z-10"
          style={{ filter: 'blur(8px)', WebkitFilter: 'blur(8px)' }}
          onError={(e) => {
            // Hide video element if it fails to load
            console.log('Video failed to load, showing fallback');
            (e.target as HTMLVideoElement).style.display = 'none';
          }}
        >
          <source src="/videos/inzint-hero.webm" type="video/webm" />
          <source src="/videos/inzint-hero-optimized.mp4" type="video/mp4" />
          {/* Fallback message for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>

        {/* Gradient overlay - primary blue color, 50% opaque at top, 100% opaque at bottom */}
        <div
          className="absolute inset-0 z-20"
          style={{
            background: 'linear-gradient(to bottom, rgba(0, 105, 255, 0.5) 30%, rgba(0, 105, 255, 0.7) 50%, rgba(0, 105, 255, 0.9) 75%, rgba(0, 105, 255, 1) 100%)'
          }}
        />

        {/* Grid pattern overlay - commented out as grid.svg is missing */}
        {/* <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" /> */}

        {/* Gradient orbs for additional visual effect (on top of overlay) */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl z-30"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl z-30"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-40 w-full max-w-7xl mx-auto px-4">
        <AnimatePresence mode="wait">
          {/* Problem Phase - You tried AI */}
          {currentPhase === 'problem' && (
            <motion.div
              key="problem"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center max-w-5xl mx-auto"
            >
              <motion.div
                className="flex justify-center gap-8 mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0 }}
                  className="relative group"
                >
                  <Code2 className="w-16 h-16 text-gray-500 mb-8" />
                  <motion.span
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    ChatGPT
                  </motion.span>
                </motion.div>
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
                  className="relative group"
                >
                  <Brain className="w-16 h-16 text-gray-500 mb-8" />
                  <motion.span
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                  >
                    Claude
                  </motion.span>
                </motion.div>
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.6 }}
                  className="relative group"
                >
                  <Sparkles className="w-16 h-16 text-gray-500 mb-8" />
                  <motion.span
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 }}
                  >
                    Copilot
                  </motion.span>
                </motion.div>
              </motion.div>

              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                {problemTypedText}
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              >
                Every AI tool out there.
              </motion.p>

              <motion.p
                className="text-lg text-gray-200 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.8 }}
              >
                But something kept going wrong...
              </motion.p>
            </motion.div>
          )}

          {/* Frustration Phase */}
          {currentPhase === 'frustration' && (
            <motion.div
              key="frustration"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <AlertTriangle className="w-20 h-20 mx-auto mb-6" style={{ color: 'rgb(237, 64, 59)' }} />
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                {STORY_TEXTS.frustration}
              </h2>
              <p className="text-xl text-white">Sound familiar?</p>
            </motion.div>
          )}

          {/* Realization Phase */}
          {currentPhase === 'realization' && (
            <motion.div
              key="realization"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center max-w-4xl mx-auto"
            >
              <Brain className="w-20 h-20 mx-auto mb-6 text-white" />
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                {STORY_TEXTS.realization}
              </h2>
              <p className="text-xl text-white mb-6">
                AI doesn't know your architecture. Your standards. Your business logic.
              </p>
              <p className="text-lg text-gray-200">
                It takes a developer to orchestrate AI properly.
              </p>
            </motion.div>
          )}

          {/* Solution Phase - We are the solution */}
          {currentPhase === 'solution' && (
            <motion.div
              key="solution"
              initial={{ opacity: 0, scale: 1.2 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              <Users className="w-24 h-24 mx-auto mb-6 text-white" />
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {STORY_TEXTS.solution}
              </h2>
              <p className="text-xl text-white">
                Expert developers who know how to harness AI's full potential.
              </p>
            </motion.div>
          )}

          {/* Expertise & Results Phases - Show our work */}
          {(currentPhase === 'expertise' || currentPhase === 'results') && (
            <motion.div
              key="building"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                marginBottom: currentPhase === 'results' ? containerMargin : 0,
              }}
              className="relative"
              ref={containerRef}
            >
              {/* Header Text - Fixed position, doesn't move with scroll */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: currentPhase === 'results' ? 'auto' : 0,
                  opacity: currentPhase === 'results' ? 1 : 0
                }}
                transition={{
                  height: { duration: 0.8, ease: "easeInOut" },
                  opacity: { duration: 0.6, delay: 0.2 }
                }}
                style={{
                  opacity: currentPhase === 'results' ? contentOpacity : 1
                }}
                className="overflow-hidden relative z-10"
              >
                <div className="text-center mb-8 pt-8">
                  <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-white/10 rounded-full border border-white/30">
                    <CheckCircle className="w-4 h-4 text-white" />
                    <span className="text-sm text-white font-medium">Expert Developers + AI Tools</span>
                  </div>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                    <span className="block mb-2">{STORY_TEXTS.expertise}</span>
                    <span className="block text-white">
                      {STORY_TEXTS.results}
                    </span>
                  </h1>
                  <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
                    We're developers who've mastered every AI tool.<br/> ChatGPT, Claude, Copilot, Bolt, Bubble, Lovable -
                    we know their strengths, their limits, and how to make them deliver production-ready code.
                  </p>

                  {/* CTA Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
                  >
                    <a
                      href="https://outlook.office.com/bookwithme/user/dca57ea980d34c5ba4dd0dac1c5617f7%40inzint.com?anonymous&ismsaljsauthenabled=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 text-white rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-xl text-center"
                      style={{
                        backgroundColor: 'rgb(237, 64, 59)',
                        boxShadow: '0 4px 14px 0 rgba(237, 64, 59, 0.25)'
                      }}
                    >
                      Let's Build Your App
                    </a>
                    <Link href="/about/company/how-we-work" className="px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition-all text-center">
                      See Our Process
                    </Link>
                  </motion.div>

                  {/* Stats - Part of header content that fades with scroll */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-12"
                  >
                    {[
                      { label: 'Engineers per founder-led squad', value: '3–5', color: 'text-white' },
                      { label: 'Pilot sprint before you commit', value: '2 weeks', color: 'text-white' },
                      { label: 'Warranty after delivery', value: '30 days', color: 'text-white' },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.7 + index * 0.1 }}
                        className="text-center"
                      >
                        <div className={`text-3xl md:text-4xl font-bold ${stat.color}`}>
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-200 mt-1">{stat.label}</div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>

              {/* Code Generation Screen - Moves up on scroll to cover the content above */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                style={{
                  y: currentPhase === 'results' ? codeScreenY : 0,
                }}
                className="relative h-[800px] -mx-4 md:mx-0 z-20"
              >
                <AnimatedCodeScreen />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Indicator */}
        <AnimatePresence>
          {showScrollIndicator && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-sm text-white">See how we do it</span>
                <ChevronDown className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}