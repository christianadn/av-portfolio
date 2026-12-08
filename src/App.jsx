import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Mail,
  ExternalLink,
  Code2,
  UserRound,
  Layers,
  ArrowUpRight,
  Menu,
  X,
  Phone,
  GraduationCap,
  Briefcase,
  Zap,
  Calendar,
  MapPin,
  Sparkles,
  Globe,
  RotateCw,
  CheckCircle2,
  Cake,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  MoveVertical,
  Images,
} from 'lucide-react';

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function TiktokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function IgCarouselBadge() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
    >
      <path
        d="M8 4H17C18.6569 4 20 5.34315 20 7V16"
        stroke="#F5EFE6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="4" y="8" width="12" height="12" rx="2.5" fill="#F5EFE6" />
    </svg>
  );
}

const PORTFOLIO_DATA = {
  brandName: 'AV',
  name: 'AV Christian Adan',
  role: '3rd Year BSIT Student in Holy Cross of Davao College',
  tagline:
    'Aspiring IT professional always eager to learn, improve my craft, and build a successful career in the tech community.',
  personalInfo: {
    birthdate: 'November 1, 2005',
    location: 'Davao City, Davao del Sur',
    education: 'BSIT — 3rd Year (HCDC)',
    focus: 'Full-Stack Web & UI/UX',
    languages: 'English • Filipino • Bisaya',
    status: 'Open for Internships',
  },
  about: [
    "Hi! I'm AV Christian Adan, a 3rd Year Bachelor of Science in Information Technology (BSIT) student. I grew up with a deep curiosity about how technology works and how websites come to life. What started as simple wonder turned into a passion for exploring modern web development and building clean, reliable digital solutions.",
  ],
  email: 'avchristianadan01@gmail.com',
  phone: '09482488901',
  github: 'https://github.com/christianadn',
  facebook: 'https://www.facebook.com/av.christian.adan/',
  instagram: 'https://www.instagram.com/christianadn1/',
  tiktok: 'https://www.tiktok.com/@dannn1_l',
  profileImage: '/profile.jpg',
  igMusic: {
    title: 'Cinderella',
    artist: 'Rema',
  },
  experience: [
    {
      role: 'BSIT Educational Tour & Industry Immersion — Cebu City',
      organization: 'Holy Cross of Davao College',
      location: 'Cebu City, Philippines',
      period: '2026',
      description:
        'Explored Cebu’s thriving IT ecosystem, visited software engineering companies, attended industry tech talks on enterprise cloud systems and agile workflows, and captured unforgettable moments across the Queen City of the South.',
      // 3D Museum Walkthrough Exhibits (Photos 7 to 20)
      // 3D Museum Walkthrough Exhibits (Matches your exact files: cebu-8 to cebu-18 & cebu-20)
      museumPhotos: [
        {
          src: '/cebu/cebu-8.jpg',
          title: 'Exhibit 08 — Enterprise Cloud Briefing',
          location: 'Cebu Business Park',
          caption: 'Hands-on session exploring modern cloud infrastructure and agile product teams.',
        },
        {
          src: '/cebu/cebu-9.jpg',
          title: 'Exhibit 09 — Software Architecture Talk',
          location: 'Cebu City, Philippines',
          caption: 'Insights from senior engineers on scalable web applications and DevOps workflows.',
        },
        {
          src: '/cebu/cebu-10.jpg',
          title: 'Exhibit 10 — Engineering Lab Tour',
          location: 'Lahug Tech District',
          caption: 'Touring collaborative development pods and QA testing environments.',
        },
        {
          src: '/cebu/cebu-11.jpg',
          title: 'Exhibit 11 — UI/UX & Product Workshop',
          location: 'Cebu Business Park',
          caption: 'Discussing user-centered design systems and real-world product iterations.',
        },
        {
          src: '/cebu/cebu-12.jpg',
          title: 'Exhibit 12 — HCDC BSIT Cohort',
          location: 'Cebu City, Philippines',
          caption: 'Representing Holy Cross of Davao College during our 2026 educational tour.',
        },
        {
          src: '/cebu/cebu-13.jpg',
          title: 'Exhibit 13 — Tech Industry Networking',
          location: 'Cebu IT Park',
          caption: 'Connecting with Cebu-based software developers and tech leads.',
        },
        {
          src: '/cebu/cebu-14.jpg',
          title: 'Exhibit 14 — Innovation Hub Visit',
          location: 'Mandaue, Cebu',
          caption: 'Observing enterprise IT operations and modern digital solutions.',
        },
        {
          src: '/cebu/cebu-15.jpg',
          title: 'Exhibit 15 — Queen City Skyline',
          location: 'Tops Lookout, Cebu',
          caption: 'Evening overlooking the Queen City of the South after a full day of company visits.',
        },
        {
          src: '/cebu/cebu-16.jpg',
          title: 'Exhibit 16 — Heritage & Culture Walk',
          location: 'Downtown Cebu City',
          caption: 'Exploring Cebu’s historic landmarks alongside classmates and faculty mentors.',
        },
        {
          src: '/cebu/cebu-17.jpg',
          title: 'Exhibit 17 — Coastal Horizon',
          location: 'Mactan Island, Cebu',
          caption: 'Scenic break along the Mactan coastline during the educational immersion.',
        },
        {
          src: '/cebu/cebu-18.jpg',
          title: 'Exhibit 18 — Evening City Lights',
          location: 'Cebu Waterfront',
          caption: 'Reflecting on key takeaways from our industry visits across Metro Cebu.',
        },
        {
          src: '/cebu/cebu-20.jpg',
          title: 'Exhibit 20 — Closing Immersion Day',
          location: 'Mactan, Cebu',
          caption: 'Wrapping up an unforgettable week of learning, networking, and inspiration.',
        },
      ],
      // Cebu Highlights Grid Below the 3D Museum (Photos 1 to 6)
      highlightPhotos: [
        {
          src: '/cebu/cebu-1.jpg',
          title: 'Cebu Highlight 01',
          location: 'Cebu City, Philippines',
          caption: 'BSIT Educational Tour & Industry Immersion highlight.',
        },
        {
          src: '/cebu/cebu-2.jpg',
          title: 'Cebu Highlight 02',
          location: 'Cebu City, Philippines',
          caption: 'BSIT Educational Tour & Industry Immersion highlight.',
        },
        {
          src: '/cebu/cebu-3.jpg',
          title: 'Cebu Highlight 03',
          location: 'Cebu City, Philippines',
          caption: 'BSIT Educational Tour & Industry Immersion highlight.',
        },
        {
          src: '/cebu/cebu-4.jpg',
          title: 'Cebu Highlight 04',
          location: 'Cebu City, Philippines',
          caption: 'BSIT Educational Tour & Industry Immersion highlight.',
        },
        {
          src: '/cebu/cebu-5.jpg',
          title: 'Cebu Highlight 05',
          location: 'Cebu City, Philippines',
          caption: 'BSIT Educational Tour & Industry Immersion highlight.',
        },
        {
          src: '/cebu/cebu-6.jpg',
          title: 'Cebu Highlight 06',
          location: 'Cebu City, Philippines',
          caption: 'BSIT Educational Tour & Industry Immersion highlight.',
        },
      ],
    },
  ],
  skills: [
    {
      category: 'Frontend Development',
      items: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
        { name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
        { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      ],
    },
    {
      category: 'Backend & Databases',
      items: [
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
        { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
      ],
    },
    {
      category: 'Tools & Deployment',
      items: [
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', invert: true },
        { name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
        { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg', invert: true },
        { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
        { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
      ],
    },
    {
      category: 'App Development',
      items: [
        { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'Expo', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg' },
      ],
    },
  ],
  projects: [
    {
      title: 'Student Task & Study Tracker',
      description:
        'A responsive productivity web app designed to organize coursework deadlines, exam schedules, and daily study goals.',
      tags: ['React', 'Tailwind CSS', 'Local Storage'],
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Campus Event Portal',
      description:
        'An information hub and event registration interface built for student organizations and university activities.',
      tags: ['React', 'Vite', 'Firebase'],
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Personal Developer Portfolio',
      description:
        'My personal portfolio built from scratch with React, Vite, and Tailwind CSS, deployed continuously on Vercel.',
      tags: ['React', 'Tailwind CSS', 'Vercel'],
      liveUrl: '#',
      repoUrl: '#',
    },
  ],
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [themeSwitchPulled, setThemeSwitchPulled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Luxury Card Flip State
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Full-Screen Lightbox Gallery State
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    photos: [],
    currentIndex: 0,
    title: '',
  });
  const [failedImages, setFailedImages] = useState({});
  const [contactStatus, setContactStatus] = useState('idle');

  // 3D Museum Walkthrough Refs (Zero-lag DOM updates without React re-renders on scroll)
  const museumTrackRef = useRef(null);
  const museumWorldRef = useRef(null);
  const museumProgressBarRef = useRef(null);
  const [activeWingIndex, setActiveWingIndex] = useState(0);

  // 3D Museum Corridor Geometry Math (Photos 7–20 = 14 Exhibits)
  const primaryExperience = PORTFOLIO_DATA.experience[0];
  const museumPhotos = primaryExperience.museumPhotos;
  const highlightPhotos = primaryExperience.highlightPhotos;
  const frameSpacing = 620;
  const maxCameraTravel = (museumPhotos.length - 1) * frameSpacing + 360;

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const scrolled = window.scrollY > 72;
        setIsScrolled((current) => (current === scrolled ? current : scrolled));

        if (museumTrackRef.current && museumWorldRef.current) {
          const rect = museumTrackRef.current.getBoundingClientRect();
          const scrollableDistance = rect.height - window.innerHeight;
          if (scrollableDistance > 0) {
            const traveled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
            const progress = traveled / scrollableDistance;
            const currentZ = progress * maxCameraTravel;

            // Update GPU transform variable directly without re-rendering React
            museumWorldRef.current.style.setProperty('--cam-z', `${currentZ}px`);

            if (museumProgressBarRef.current) {
              museumProgressBarRef.current.style.width = `${Math.round(progress * 100)}%`;
            }

            const nextIndex = Math.min(
              museumPhotos.length - 1,
              Math.max(0, Math.round(currentZ / frameSpacing))
            );
            setActiveWingIndex((prev) => (prev === nextIndex ? prev : nextIndex));
          }
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [maxCameraTravel, museumPhotos.length]);

  // Preloader States
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [surgeFlash, setSurgeFlash] = useState(false);
  const [isSplittingCurtain, setIsSplittingCurtain] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Hero entrance & typewriter
  const [heroVisible, setHeroVisible] = useState(false);
  const [typedTagline, setTypedTagline] = useState('');

  // Clean Solid / Matte Surface Helpers with Hover Color Shift
  const cardSurface = darkMode
    ? 'border-[#254D3E] bg-[#0B221A] shadow-[0_18px_42px_rgba(2,10,8,0.55)] hover:border-[#C084FC]/70 hover:bg-[#171B2E] hover:shadow-[0_22px_50px_rgba(147,51,234,0.28)]'
    : 'border-[#D5C5AF] bg-[#FDF9F3] shadow-[0_16px_38px_rgba(15,42,34,0.08)] hover:border-[#7E22CE]/55 hover:bg-[#F5EEFB] hover:shadow-[0_20px_45px_rgba(126,34,206,0.16)]';

  const nestedSurface = darkMode
    ? 'border-[#2E5B4A] bg-[#112E24] group-hover/pill:bg-[#1A2036] group-hover/social:bg-[#1A2036]'
    : 'border-[#DFD2BF] bg-[#F5EDE1] group-hover/pill:bg-[#EFE4FA] group-hover/social:bg-[#EFE4FA]';

  // Lightbox Controls (Clicking any wall painting or highlight opens full-screen; X returns right back)
  const openLightbox = (photos, index, title) => {
    setLightboxState({
      isOpen: true,
      photos,
      currentIndex: index,
      title,
    });
  };

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const nextPhoto = useCallback(() => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.photos.length,
    }));
  }, []);

  const prevPhoto = useCallback(() => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.photos.length) % prev.photos.length,
    }));
  }, []);

  // Lock background page scroll while full-screen exhibit is open so your exact museum position is preserved
  useEffect(() => {
    if (!lightboxState.isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxState.isOpen]);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get('name'),
      email: formData.get('senderEmail'),
      message: formData.get('message'),
      website: formData.get('website'),
    };

    setContactStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || 'Your message could not be sent. Please try again later.');
      }

      form.reset();
      setContactStatus('sent');
    } catch (error) {
      setContactStatus(
        error instanceof Error ? `error:${error.message}` : 'error:Unable to send your message.'
      );
    }
  };

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]');

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [darkMode]);

  useEffect(() => {
    if (!lightboxState.isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState.isOpen, closeLightbox, nextPhoto, prevPhoto]);

  useEffect(() => {
    if (!heroVisible) return;
    let index = 0;
    const text = PORTFOLIO_DATA.tagline;
    const startDelay = setTimeout(() => {
      const typingInterval = setInterval(() => {
        index += 1;
        setTypedTagline(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(typingInterval);
        }
      }, 22);
      return () => clearInterval(typingInterval);
    }, 350);

    return () => clearTimeout(startDelay);
  }, [heroVisible]);

  useEffect(() => {
    const entranceDuration = 1150;
    const progressDuration = 950;
    const revealDelay = 100;
    const curtainDuration = 800;
    const startTime = performance.now();
    let frameId;
    let revealTimeout;
    let closeTimeout;

    const updateProgress = (timestamp) => {
      const elapsed = Math.max(timestamp - startTime - entranceDuration, 0);
      const progress = Math.min(Math.floor((elapsed / progressDuration) * 100), 100);
      setLoadingProgress(progress);

      if (elapsed < progressDuration) {
        frameId = requestAnimationFrame(updateProgress);
        return;
      }

      setSurgeFlash(true);
      revealTimeout = window.setTimeout(() => {
        setSurgeFlash(false);
        setIsSplittingCurtain(true);
        setHeroVisible(true);
        closeTimeout = window.setTimeout(() => setIsLoading(false), curtainDuration);
      }, revealDelay);
    };

    frameId = requestAnimationFrame(updateProgress);
    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(revealTimeout);
      window.clearTimeout(closeTimeout);
    };
  }, []);

  const getLoaderStatusText = () => {
    if (loadingProgress < 30) return 'INITIALIZING FOREST CORE';
    if (loadingProgress < 65) return 'SYNCHRONIZING INTERFACE';
    if (loadingProgress < 95) return 'IGNITING VIOLET AURA';
    return 'EXPERIENCE READY';
  };

  const galaxyStars = [
    { top: '6%', left: '10%', size: 2.5, duration: '3.2s', delay: '0s' },
    { top: '12%', left: '28%', size: 2, duration: '4.5s', delay: '1.1s' },
    { top: '8%', left: '52%', size: 3, duration: '3.8s', delay: '0.4s' },
    { top: '15%', left: '74%', size: 2, duration: '5s', delay: '2.2s' },
    { top: '10%', left: '91%', size: 2.5, duration: '3.5s', delay: '1.6s' },
    { top: '24%', left: '16%', size: 2, duration: '4.1s', delay: '0.7s' },
    { top: '28%', left: '42%', size: 3, duration: '3.9s', delay: '2.8s' },
    { top: '22%', left: '66%', size: 2, duration: '4.7s', delay: '1.3s' },
    { top: '31%', left: '86%', size: 2.5, duration: '3.4s', delay: '0.2s' },
    { top: '42%', left: '7%', size: 3, duration: '4.3s', delay: '1.9s' },
    { top: '46%', left: '34%', size: 2, duration: '3.6s', delay: '0.9s' },
    { top: '40%', left: '58%', size: 2.5, duration: '4.8s', delay: '2.5s' },
    { top: '48%', left: '80%', size: 2, duration: '3.7s', delay: '1.4s' },
    { top: '58%', left: '19%', size: 2.5, duration: '4.2s', delay: '0.6s' },
    { top: '63%', left: '47%', size: 3, duration: '3.3s', delay: '2.1s' },
    { top: '60%', left: '71%', size: 2, duration: '4.9s', delay: '1.7s' },
    { top: '67%', left: '93%', size: 2.5, duration: '3.8s', delay: '0.3s' },
    { top: '76%', left: '12%', size: 2, duration: '4.4s', delay: '2.4s' },
    { top: '81%', left: '38%', size: 3, duration: '3.5s', delay: '1.2s' },
    { top: '78%', left: '62%', size: 2, duration: '4.6s', delay: '0.8s' },
    { top: '85%', left: '84%', size: 2.5, duration: '3.9s', delay: '1.8s' },
    { top: '92%', left: '24%', size: 2, duration: '4.1s', delay: '2.7s' },
    { top: '90%', left: '54%', size: 3, duration: '3.6s', delay: '0.5s' },
    { top: '94%', left: '77%', size: 2, duration: '4.3s', delay: '1.5s' },
  ];

  const snowflakes = Array.from({ length: 24 }, (_, index) => ({
    id: index,
    left: `${(index * 41) % 100}%`,
    size: index % 4 === 0 ? 3 : 2,
    duration: `${16 + (index % 7) * 1.5}s`,
    delay: `-${(index * 17) % 18}s`,
    drift: `${((index * 19) % 72) - 36}px`,
  }));

  const cosmicComets = [
    { id: 'comet-one', top: '18%', left: '-12%', angle: '-14deg', width: '130px', duration: '8s', delay: '0s' },
    { id: 'comet-two', top: '64%', left: '-16%', angle: '-7deg', width: '95px', duration: '8s', delay: '4s' },
  ];

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    const navbarOffset = 90;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarOffset;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 900;
    let startTime = null;

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialProfiles = [
    { name: 'Facebook', href: PORTFOLIO_DATA.facebook, icon: FacebookIcon },
    { name: 'Instagram', href: PORTFOLIO_DATA.instagram, icon: InstagramIcon },
    { name: 'TikTok', href: PORTFOLIO_DATA.tiktok, icon: TiktokIcon },
  ];

  const cardDossierItems = [
    { icon: Calendar, label: 'Birthdate', value: PORTFOLIO_DATA.personalInfo.birthdate },
    { icon: MapPin, label: 'Location', value: PORTFOLIO_DATA.personalInfo.location },
    { icon: GraduationCap, label: 'Academic', value: PORTFOLIO_DATA.personalInfo.education },
    { icon: Sparkles, label: 'Core Focus', value: PORTFOLIO_DATA.personalInfo.focus },
    { icon: Globe, label: 'Languages', value: PORTFOLIO_DATA.personalInfo.languages },
  ];

  const aboutProfileDetails = [
    { icon: MapPin, text: 'Philippines' },
    { icon: Cake, text: '21 Years Old' },
    { icon: GraduationCap, text: 'Holy Cross of Davao College' },
  ];

  const aboutSocialLinks = [
    { label: 'Facebook Profile', href: PORTFOLIO_DATA.facebook, icon: FacebookIcon },
    { label: 'Instagram Profile', href: PORTFOLIO_DATA.instagram, icon: InstagramIcon },
    { label: 'GitHub Profile', href: PORTFOLIO_DATA.github, icon: GithubIcon },
  ];

  const contactLinks = [
    {
      label: 'Email',
      value: PORTFOLIO_DATA.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PORTFOLIO_DATA.email)}`,
      icon: Mail,
      external: true,
    },
    { label: 'Phone', value: PORTFOLIO_DATA.phone, href: `tel:+63${PORTFOLIO_DATA.phone.slice(1)}`, icon: Phone },
    { label: 'GitHub', value: 'GitHub Profile', href: PORTFOLIO_DATA.github, icon: GithubIcon, external: true },
    { label: 'Facebook', value: 'Facebook Profile', href: PORTFOLIO_DATA.facebook, icon: FacebookIcon, external: true },
  ];

  // Zero-rerender mouse tilt handlers using CSS custom properties
  const handleMuseumMouseMove = (e) => {
    if (!museumWorldRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    museumWorldRef.current.style.setProperty('--tilt-x', `${(-ny * 3.5).toFixed(2)}deg`);
    museumWorldRef.current.style.setProperty('--tilt-y', `${(nx * 5.5).toFixed(2)}deg`);
  };

  const handleMuseumMouseLeave = () => {
    if (!museumWorldRef.current) return;
    museumWorldRef.current.style.setProperty('--tilt-x', '0deg');
    museumWorldRef.current.style.setProperty('--tilt-y', '0deg');
  };

  const scrollToExhibit = (index) => {
    if (!museumTrackRef.current) return;
    const rect = museumTrackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollableDistance = rect.height - window.innerHeight;
    const targetProgress = Math.min(
      1,
      Math.max(0, (index * frameSpacing) / maxCameraTravel)
    );
    window.scrollTo({
      top: trackTop + targetProgress * scrollableDistance,
      behavior: 'smooth',
    });
  };

  const activeLightboxPhoto = lightboxState.photos[lightboxState.currentIndex];

  return (
    <div
      style={{ fontFamily: "'Inter', sans-serif" }}
      className={`min-h-screen font-sans transition-colors duration-500 relative overflow-x-clip ${
        darkMode
          ? 'bg-[#05130E] text-[#F5EFE6] selection:bg-[#9333EA]/40 selection:text-[#F5EFE6]'
          : 'bg-[#F5EDE1] text-[#0F2A22] selection:bg-[#7E22CE]/20 selection:text-[#0F2A22]'
      }`}
    >
      {/* Centered portfolio intro loader */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden">
          <div
            className={`loader-curtain absolute inset-x-0 top-0 h-1/2 bg-[#04100C] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isSplittingCurtain ? '-translate-y-full' : 'translate-y-0'
            }`}
          />
          <div
            className={`loader-curtain absolute inset-x-0 bottom-0 h-1/2 bg-[#04100C] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isSplittingCurtain ? 'translate-y-full' : 'translate-y-0'
            }`}
          />
          <div
            className={`loader-design-fade-in absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C084FC] to-transparent transition-all duration-500 ${
              isSplittingCurtain
                ? 'opacity-0 scale-x-150'
                : surgeFlash
                ? 'opacity-100 scale-x-100 shadow-[0_0_25px_4px_rgba(192,132,252,0.95)]'
                : 'opacity-35 scale-x-75'
            }`}
          />

          <div
            className={`loader-center-content relative z-10 flex h-full w-full flex-col items-center justify-center px-6 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSplittingCurtain ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          >
            <div
              className="animate-loader-glow loader-design-fade-in pointer-events-none absolute inset-0 m-auto h-[34rem] w-[34rem] max-h-[90vh] max-w-[90vw] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(16,185,129,0.22) 0%, rgba(147,51,234,0.2) 42%, transparent 72%)',
              }}
            />

            <div className="loader-stagger-in loader-stagger-first relative flex h-44 w-44 items-center justify-center">
              <div className="animate-loader-pulse-ring absolute inset-0 rounded-full border border-[#34D399]/30 bg-[#10B981]/5 blur-sm" />
              <div className="animate-loader-orbit absolute inset-1 rounded-full border border-dashed border-[#E8DDCC]/45" />
              <div className="animate-loader-orbit-reverse absolute inset-4 rounded-full border-2 border-transparent border-t-[#F5EFE6] border-r-[#C084FC] shadow-[0_0_24px_rgba(192,132,252,0.45)]">
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#F5EFE6] shadow-[0_0_12px_3px_#C084FC]" />
              </div>
              <div className="animate-loader-orbit absolute inset-8 rounded-full border border-[#F5EFE6]/15 border-b-[#34D399]" />

              <div
                className={`relative flex h-24 w-24 flex-col items-center justify-center rounded-full border transition-all duration-300 ${
                  surgeFlash
                    ? 'scale-110 border-[#F5EFE6] bg-[#143D30] shadow-[0_0_60px_rgba(192,132,252,0.95)]'
                    : 'border-[#34D399]/40 bg-[#071D16] shadow-[0_0_40px_rgba(16,185,129,0.45)]'
                }`}
              >
                <span className="animate-loader-shimmer bg-gradient-to-r from-[#F5EFE6] via-[#D8B4FE] to-[#6EE7B7] bg-clip-text text-3xl font-extrabold tracking-[0.18em] text-transparent pl-1">
                  {PORTFOLIO_DATA.brandName}
                </span>
                <div className="mt-1 flex items-center gap-1">
                  <span className="h-1 w-1 rounded-full bg-[#34D399]" />
                  <Zap
                    size={11}
                    className={`text-[#C084FC] ${surgeFlash ? 'scale-125 text-[#F5EFE6]' : 'animate-pulse'}`}
                  />
                  <span className="h-1 w-1 rounded-full bg-[#34D399]" />
                </div>
              </div>
            </div>

            <div className="loader-stagger-in loader-stagger-middle mt-8 text-center">
              <h2 className="animate-loader-shimmer bg-gradient-to-r from-[#E8DDCC] via-[#F5EFE6] to-[#D8B4FE] bg-clip-text text-sm sm:text-base font-bold uppercase tracking-[0.35em] text-transparent">
                {PORTFOLIO_DATA.name}
              </h2>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.22em] text-[#6EE7B7]/85 uppercase">
                Welcome to my portfolio
              </p>
            </div>

            <div className="loader-stagger-in loader-stagger-last mt-8 w-64 sm:w-72">
              <div className="mb-2 flex items-end justify-between">
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#D6CBB8]">
                  {getLoaderStatusText()}
                </span>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold tracking-tight text-[#F5EFE6] tabular-nums">
                    {String(loadingProgress).padStart(2, '0')}
                  </span>
                  <span className="ml-0.5 text-xs font-semibold text-[#C084FC]">%</span>
                </div>
              </div>

              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#F5EFE6]/15">
                <div
                  style={{ width: `${loadingProgress}%` }}
                  className="relative h-full rounded-full bg-gradient-to-r from-[#10B981] via-[#A855F7] to-[#F5EFE6] shadow-[0_0_16px_rgba(192,132,252,0.95)] transition-all duration-150 ease-out"
                >
                  <span
                    aria-hidden="true"
                    className="loader-progress-shimmer absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#F5EFE6] to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ambient Background (Forest Green + Warm Beige + Mystic Purple) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {darkMode ? (
          <>
            <div
              className="animate-galaxy-spin absolute -top-1/4 -left-1/4 h-[150vmax] w-[150vmax] rounded-full opacity-90 blur-3xl"
              style={{
                background: `conic-gradient(from 45deg at 50% 50%,
                  rgba(5, 19, 14, 0.96) 0deg,
                  rgba(16, 185, 129, 0.24) 65deg,
                  rgba(245, 239, 230, 0.12) 120deg,
                  rgba(10, 34, 26, 0.82) 185deg,
                  rgba(147, 51, 234, 0.28) 250deg,
                  rgba(20, 83, 45, 0.42) 310deg,
                  rgba(5, 19, 14, 0.96) 360deg)`,
              }}
            />
            <div
              className="animate-galaxy-reverse absolute top-1/4 right-[-15%] h-[42rem] w-[42rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(168,85,247,0.22) 0%, rgba(20,83,45,0.34) 48%, transparent 72%)',
              }}
            />
            <div
              className="absolute bottom-[-15%] left-[-10%] h-[36rem] w-[36rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(52,211,153,0.18) 0%, rgba(107,33,168,0.24) 52%, transparent 75%)',
              }}
            />
          </>
        ) : (
          <>
            <div
              className="absolute -top-24 right-[8%] h-[30rem] w-[30rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(216,180,254,0.38) 0%, rgba(167,243,208,0.28) 50%, transparent 75%)',
              }}
            />
            <div
              className="absolute bottom-[-10%] left-[5%] h-[28rem] w-[28rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(187,247,208,0.38) 0%, rgba(232,221,204,0.4) 55%, transparent 75%)',
              }}
            />
          </>
        )}

        {galaxyStars.map((star, idx) => (
          <span
            key={idx}
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
            className={`animate-star-twinkle absolute rounded-full ${
              darkMode
                ? idx % 3 === 0
                  ? 'bg-[#F5EFE6]'
                  : idx % 3 === 1
                  ? 'bg-[#D8B4FE]'
                  : 'bg-[#6EE7B7]'
                : idx % 2 === 0
                ? 'bg-[#15803D]/40'
                : 'bg-[#7E22CE]/35'
            }`}
          />
        ))}

        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            style={{
              left: flake.left,
              top: 0,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--snow-drift': flake.drift,
            }}
            className={`animate-snowfall absolute rounded-full ${
              darkMode ? 'bg-[#F5EFE6]/70' : 'bg-[#15803D]/35'
            }`}
          />
        ))}

        {cosmicComets.map((comet) => (
          <div
            key={comet.id}
            style={{
              top: comet.top,
              left: comet.left,
              transform: `rotate(${comet.angle})`,
            }}
            className="absolute origin-left"
          >
            <div
              style={{
                width: comet.width,
                animationDuration: comet.duration,
                animationDelay: comet.delay,
              }}
              className={`animate-cosmic-comet relative h-[2px] rounded-full ${
                darkMode
                  ? 'bg-gradient-to-r from-transparent via-[#C084FC]/80 to-[#F5EFE6]'
                  : 'bg-gradient-to-r from-transparent via-[#7E22CE]/45 to-[#14532D]/70'
              }`}
            />
          </div>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* SOLID / MATTE DYNAMIC ISLAND NAVBAR (NO LIQUID GLASS)                 */}
      {/* ===================================================================== */}
      <header
        className={`portfolio-navbar-header fixed inset-x-0 z-50 flex justify-center px-4 transition-[top] duration-400 ease-out ${
          isScrolled ? 'top-3' : 'top-5'
        }`}
      >
        <div
          className={`portfolio-navbar-shell relative flex items-center gap-1 border transition-[width,padding,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'w-full max-w-5xl justify-center rounded-full px-8 py-2'
              : 'w-fit rounded-full px-3 py-2 hover:px-4'
          } ${
            darkMode
              ? isScrolled
                ? 'border-[#254D3E] bg-[#0B221A] shadow-[0_8px_24px_rgba(2,10,8,0.55)]'
                : 'border-[#34D399]/35 bg-[#0B221A] shadow-[0_12px_32px_rgba(2,10,8,0.75)] hover:border-[#C084FC]/60'
              : isScrolled
              ? 'border-[#D5C5AF] bg-[#FDF9F3] shadow-[0_8px_24px_rgba(15,42,34,0.1)]'
              : 'border-[#CBB89E] bg-[#FDF9F3] shadow-[0_12px_32px_rgba(15,42,34,0.14)] hover:border-[#7E22CE]/45'
          }`}
        >
          <nav className={`hidden md:flex items-center gap-1 ${isScrolled ? 'flex-1 justify-center' : ''}`}>
            {navLinks.map((link) => {
              const isHovered = hoveredNav === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredNav(link.name)}
                  onMouseLeave={() => setHoveredNav(null)}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 active:scale-95 ${
                    isHovered
                      ? darkMode
                        ? 'bg-[#7E22CE] text-[#F5EFE6] shadow-[0_4px_14px_rgba(147,51,234,0.45)]'
                        : 'bg-[#14532D] text-[#FAF6F0] shadow-[0_4px_12px_rgba(20,83,45,0.22)]'
                      : darkMode
                      ? 'text-[#E8DDCC] hover:text-[#F5EFE6]'
                      : 'text-[#163B2F] hover:text-[#6B21A8]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 md:hidden ${
              darkMode
                ? 'text-[#F5EFE6] hover:bg-[#14372B]'
                : 'text-[#0F2A22] hover:bg-[#EFE5D6] hover:text-[#6B21A8]'
            }`}
            aria-label="Toggle Menu"
          >
            <span>Menu</span>
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          {mobileMenuOpen && (
            <nav
              className={`fixed top-16 left-1/2 -translate-x-1/2 w-56 rounded-3xl border p-3 shadow-2xl md:hidden ${
                darkMode
                  ? 'border-[#2E5B4A] bg-[#0B221A]'
                  : 'border-[#D5C5AF] bg-[#FDF9F3] shadow-[#0F2A22]/15'
              }`}
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => setHoveredNav(link.name)}
                    onMouseLeave={() => setHoveredNav(null)}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className={`rounded-2xl px-4 py-2.5 text-center text-sm font-medium transition-all duration-300 ${
                      darkMode
                        ? 'text-[#F5EFE6] hover:bg-[#7E22CE] hover:text-white'
                        : 'text-[#163B2F] hover:bg-[#14532D] hover:text-[#FAF6F0]'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>

        {/* Lamp Pull Bar Button */}
        <button
          onClick={() => {
            setDarkMode((mode) => !mode);
            setThemeSwitchPulled(true);
          }}
          aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className={`lamp-pull absolute right-6 top-0 z-50 flex h-[156px] w-11 justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
            darkMode
              ? 'text-[#D8B4FE] focus-visible:outline-[#C084FC]'
              : 'text-[#14532D] focus-visible:outline-[#7E22CE]'
          } ${themeSwitchPulled ? 'lamp-pull-animate' : ''}`}
        >
          <span key={darkMode ? 'dark' : 'light'} aria-hidden="true" className="lamp-pull-cord">
            <svg className="lamp-pull-chain" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path className="lamp-cord-base" d="M50 0 C50 30 50 70 50 100" />
              <path className="lamp-cord-highlight" d="M50 0 C50 30 50 70 50 100" />
            </svg>
            <span className="lamp-pull-tie">
              <span className="lamp-pull-tie-knot" />
              <span className="lamp-pull-tie-blade" />
            </span>
          </span>
        </button>
      </header>
      <div className="h-12" aria-hidden="true" />

      <main className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="flex flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:items-center">
            {/* Left Side */}
            <div className="flex-1 text-center lg:flex lg:flex-col lg:self-stretch lg:justify-between lg:pt-6 lg:pb-6 lg:text-left">
              <p
                className={`text-base sm:text-lg font-medium tracking-normal transition-all duration-700 ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${darkMode ? 'text-[#D8B4FE]' : 'text-[#6B21A8]'}`}
              >
                Hi, I’m{' '}
                <span className={`font-semibold ${darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'}`}>
                  {PORTFOLIO_DATA.name}
                </span>
              </p>

              <h1
                style={{ fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" }}
                className={`mt-2.5 lg:mt-0 flex items-start justify-center lg:justify-start gap-2.5 text-2xl sm:text-4xl font-normal tracking-wide uppercase leading-tight transition-all duration-700 delay-150 ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'}`}
              >
                <GraduationCap
                  size={30}
                  className={`mt-1 shrink-0 ${darkMode ? 'text-[#34D399]' : 'text-[#15803D]'}`}
                />
                <span
                  className={`bg-clip-text text-transparent ${
                    darkMode
                      ? 'bg-gradient-to-r from-[#F5EFE6] via-[#6EE7B7] to-[#C084FC]'
                      : 'bg-gradient-to-r from-[#0F2A22] via-[#15803D] to-[#7E22CE]'
                  }`}
                >
                  3rd Year BSIT Student in
                  <br />
                  Holy Cross of Davao College
                </span>
              </h1>

              <div
                className={`mt-5 lg:mt-0 min-h-[3.5rem] max-w-lg mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed transition-all duration-700 delay-300 ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${darkMode ? 'text-[#E8DDCC]/90' : 'text-[#234338]'}`}
              >
                <span>{typedTagline}</span>
                <span
                  aria-hidden="true"
                  className={`ml-0.5 inline-block h-4 w-[2px] align-middle animate-pulse ${
                    darkMode ? 'bg-[#C084FC]' : 'bg-[#7E22CE]'
                  }`}
                />
              </div>

              <div
                className={`mt-7 lg:mt-0 flex flex-wrap items-center justify-center lg:justify-start gap-4 transition-all duration-700 delay-[450ms] ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                <a
                  href="#projects"
                  onClick={(e) => handleSmoothScroll(e, '#projects')}
                  className={`thunder-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5 ${
                    darkMode
                      ? 'bg-[#F5EFE6] text-[#05130E] shadow-emerald-950/50 hover:bg-white'
                      : 'bg-[#14532D] text-[#FAF6F0] shadow-[#0F2A22]/25 hover:bg-[#166534]'
                  }`}
                >
                  View My Work <ArrowUpRight size={18} />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, '#contact')}
                  className={`thunder-hover inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-[#C084FC]/50 bg-[#112E24] text-[#F5EFE6] hover:border-[#C084FC] hover:bg-[#1A2036]'
                      : 'border-[#7E22CE]/35 bg-[#FDF9F3] text-[#0F2A22] hover:border-[#7E22CE] hover:bg-[#F5EEFB]'
                  }`}
                >
                  Get In Touch
                </a>
              </div>

              <div
                className={`mt-6 lg:mt-0 mx-auto lg:mx-0 flex flex-wrap items-center justify-center gap-2 sm:justify-start sm:gap-3 transition-all duration-700 delay-[550ms] ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                {socialProfiles.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className={`thunder-hover flex h-12 shrink-0 items-center gap-1.5 rounded-xl border px-2 shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 sm:gap-2 sm:px-3 ${
                        darkMode
                          ? 'border-[#2E5B4A] bg-[#0B221A] text-[#E8DDCC] hover:border-[#C084FC] hover:bg-[#171B2E] hover:text-[#F5EFE6]'
                          : 'border-[#D5C5AF] bg-[#FDF9F3] text-[#0F2A22] hover:border-[#7E22CE] hover:bg-[#F5EEFB] hover:text-[#6B21A8]'
                      }`}
                    >
                      <IconComponent size={18} />
                      <span className="text-[11px] font-semibold sm:text-xs">{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Side: 3D Flippable Identity Card */}
            <div
              className={`relative shrink-0 transition-all duration-700 delay-200 ease-out ${
                heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div
                onClick={() => setIsCardFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsCardFlipped((prev) => !prev);
                  }
                }}
                aria-label="Flip profile card to view personal details"
                className={`perspective-1000 group relative h-[360px] w-[275px] cursor-pointer select-none transition-transform duration-300 ease-out hover:scale-[1.03] sm:h-[395px] sm:w-[300px] ${
                  heroVisible ? 'animate-profile-card-arrival' : 'opacity-0'
                }`}
              >
                <div
                  className={`pointer-events-none absolute -inset-2 rounded-[32px] opacity-60 blur-xl transition-all duration-500 group-hover:opacity-95 ${
                    darkMode
                      ? 'bg-gradient-to-tr from-[#10B981]/35 via-[#A855F7]/35 to-[#F5EFE6]/20'
                      : 'bg-gradient-to-tr from-[#15803D]/25 via-[#9333EA]/25 to-[#E8DDCC]/50'
                  }`}
                />

                <div
                  className={`transform-style-3d relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isCardFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT OF CARD */}
                  <div
                    className={`backface-hidden absolute inset-0 overflow-hidden rounded-[28px] p-[2px] shadow-2xl ${
                      darkMode
                        ? 'bg-gradient-to-br from-[#F5EFE6]/75 via-[#34D399]/60 to-[#9333EA]/80 shadow-[0_25px_55px_rgba(2,10,8,0.85)]'
                        : 'bg-gradient-to-br from-[#0F2A22] via-[#15803D] to-[#7E22CE] shadow-[0_25px_55px_rgba(15,42,34,0.22)]'
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#061812]">
                      <img
                        src={PORTFOLIO_DATA.profileImage}
                        alt={PORTFOLIO_DATA.name}
                        className="h-full w-full object-cover object-center"
                      />

                      <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 rounded-full border border-[#F5EFE6]/25 bg-[#05130E]/90 px-3 py-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34D399] animate-pulse" />
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[#F5EFE6]">
                          {PORTFOLIO_DATA.brandName}
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04100C] via-[#04100C]/90 to-transparent p-4 pt-12">
                        <div className="flex items-end justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8B4FE]">
                              Developer ID
                            </p>
                            <h3 className="mt-0.5 text-base font-bold tracking-tight text-[#F5EFE6]">
                              {PORTFOLIO_DATA.name}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1.5 rounded-full border border-[#C084FC]/45 bg-[#0B221A] px-2.5 py-1 text-[10px] font-semibold text-[#E8DDCC] shadow-md transition-colors group-hover:border-[#F5EFE6] group-hover:bg-[#7E22CE] group-hover:text-white">
                            <RotateCw size={11} className="transition-transform duration-500 group-hover:rotate-180" />
                            <span>Flip</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BACK OF CARD */}
                  <div
                    className={`backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-[28px] p-[2px] shadow-2xl ${
                      darkMode
                        ? 'bg-gradient-to-br from-[#F5EFE6]/75 via-[#A855F7]/70 to-[#10B981]/85 shadow-[0_25px_55px_rgba(2,10,8,0.9)]'
                        : 'bg-gradient-to-br from-[#0F2A22] via-[#7E22CE] to-[#15803D] shadow-[0_25px_55px_rgba(15,42,34,0.25)]'
                    }`}
                  >
                    <div className="relative flex h-full w-full flex-col justify-between rounded-[26px] bg-gradient-to-b from-[#0E2B21] via-[#081A14] to-[#04100C] p-5 text-[#F5EFE6]">
                      <div className="flex items-center justify-between border-b border-[#F5EFE6]/15 pb-3">
                        <div>
                          <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#6EE7B7]">
                            Personal Dossier
                          </span>
                          <h3 className="text-sm font-extrabold tracking-wide text-[#F5EFE6]">
                            {PORTFOLIO_DATA.name}
                          </h3>
                        </div>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C084FC]/40 bg-[#133529] text-xs font-extrabold tracking-wider text-[#D8B4FE]">
                          {PORTFOLIO_DATA.brandName}
                        </div>
                      </div>

                      <div className="my-auto space-y-2.5 py-2">
                        {cardDossierItems.map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <div
                              key={item.label}
                              className="flex items-center gap-2.5 rounded-xl border border-[#254D3E] bg-[#0E281F] px-3 py-2 transition-colors hover:border-[#C084FC]/70 hover:bg-[#171B2E]"
                            >
                              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#9333EA]/25 text-[#D8B4FE]">
                                <ItemIcon size={14} />
                              </div>
                              <div className="min-w-0 flex-1 text-left">
                                <p className="text-[9px] font-semibold uppercase tracking-wider text-[#D6CBB8]">
                                  {item.label}
                                </p>
                                <p className="truncate text-xs font-semibold text-[#F5EFE6]">
                                  {item.value}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F5EFE6]/15 pt-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6EE7B7]">
                          <CheckCircle2 size={12} />
                          <span>{PORTFOLIO_DATA.personalInfo.status}</span>
                        </div>

                        <div className="flex items-center gap-1 text-[10px] font-semibold text-[#D8B4FE] hover:text-[#F5EFE6]">
                          <RotateCw size={11} />
                          <span>Front</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* ABOUT ME SECTION                                                      */}
        {/* ===================================================================== */}
        <section
          id="about"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#1A3D31]' : 'border-[#D5C5AF]'
          }`}
        >
          <div className="mb-12 flex flex-col items-center text-center">
            <p className={`text-sm font-normal ${darkMode ? 'text-[#D6CBB8]' : 'text-[#4B6359]'}`}>
              Who Am I
            </p>
            <h3
              className={`mt-1 inline-flex items-center gap-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${
                darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
              }`}
            >
              <UserRound size={24} className={darkMode ? 'text-[#C084FC]' : 'text-[#7E22CE]'} />
              About Me
            </h3>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-7 lg:grid-cols-2">
            {/* LEFT CARD */}
            <div
              className={`thunder-hover ${cardSurface} relative flex flex-col items-center justify-between overflow-hidden rounded-[32px] border p-7 sm:p-8 text-center transition-all duration-500`}
            >
              <div className="w-full">
                <div className="relative mx-auto inline-flex flex-col items-center pt-6">
                  <div className="absolute -top-4 -left-8 sm:-left-12 z-20 flex flex-col items-start">
                    <div
                      className={`relative flex items-center gap-2 rounded-2xl border px-3 py-1.5 shadow-lg transition-transform duration-300 hover:scale-105 ${
                        darkMode
                          ? 'border-[#C084FC]/45 bg-[#112E24] text-[#F5EFE6] shadow-black/50'
                          : 'border-[#7E22CE]/25 bg-[#F5EDE1] text-[#0F2A22] shadow-[#0F2A22]/10'
                      }`}
                    >
                      <div className="flex h-3 items-end gap-[2px] shrink-0">
                        <span className="animate-ig-bar-1 h-full w-[2px] origin-bottom rounded-full bg-gradient-to-t from-[#10B981] to-[#6EE7B7]" />
                        <span className="animate-ig-bar-2 h-full w-[2px] origin-bottom rounded-full bg-gradient-to-t from-[#9333EA] to-[#D8B4FE]" />
                        <span className="animate-ig-bar-3 h-full w-[2px] origin-bottom rounded-full bg-gradient-to-t from-[#34D399] to-[#F5EFE6]" />
                      </div>
                      <div className="flex flex-col text-left leading-tight">
                        <span className="text-[10px] font-bold tracking-tight">
                          {PORTFOLIO_DATA.igMusic.title}
                        </span>
                        <span
                          className={`text-[8px] font-medium ${
                            darkMode ? 'text-[#D8B4FE]' : 'text-[#6B21A8]'
                          }`}
                        >
                          {PORTFOLIO_DATA.igMusic.artist}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`ml-7 -mt-1 h-2 w-2 rounded-full border ${
                        darkMode
                          ? 'border-[#C084FC]/45 bg-[#112E24]'
                          : 'border-[#7E22CE]/25 bg-[#F5EDE1]'
                      }`}
                    />
                    <div
                      className={`ml-9 mt-0.5 h-1.5 w-1.5 rounded-full border ${
                        darkMode
                          ? 'border-[#C084FC]/45 bg-[#112E24]'
                          : 'border-[#7E22CE]/25 bg-[#F5EDE1]'
                      }`}
                    />
                  </div>

                  <div className="group relative">
                    <div className="rounded-full bg-gradient-to-tr from-[#0F2A22] via-[#15803D] via-[#9333EA] to-[#F5EFE6] p-[3.5px] shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_35px_rgba(168,85,247,0.5)]">
                      <div
                        className={`rounded-full p-[3.5px] transition-colors duration-500 ${
                          darkMode ? 'bg-[#0B221A]' : 'bg-[#FDF9F3]'
                        }`}
                      >
                        <img
                          src={PORTFOLIO_DATA.profileImage}
                          alt={PORTFOLIO_DATA.name}
                          className="h-32 w-32 sm:h-36 sm:w-36 rounded-full object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <h4
                  className={`mt-5 text-xl sm:text-2xl font-extrabold tracking-tight ${
                    darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
                  }`}
                >
                  {PORTFOLIO_DATA.name}
                </h4>
              </div>

              <div className="mt-6 w-full space-y-3 text-left">
                {aboutProfileDetails.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.text} className="group/pill relative">
                      <div
                        className={`${nestedSurface} relative flex items-center gap-3.5 rounded-2xl border px-4 py-3 transition-all duration-300 group-hover/pill:-translate-y-0.5 ${
                          darkMode
                            ? 'text-[#F5EFE6] group-hover/pill:border-[#C084FC]'
                            : 'text-[#0F2A22] group-hover/pill:border-[#7E22CE]'
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                            darkMode
                              ? 'bg-[#34D399]/20 text-[#6EE7B7] group-hover/pill:bg-[#9333EA] group-hover/pill:text-[#F5EFE6]'
                              : 'bg-[#DCFCE7] text-[#15803D] group-hover/pill:bg-[#7E22CE] group-hover/pill:text-[#FAF6F0]'
                          }`}
                        >
                          <IconComponent size={16} />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold leading-snug">
                          {item.text}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-6">
              <div
                className={`thunder-hover ${cardSurface} relative overflow-hidden rounded-[32px] border p-7 sm:p-8 text-left transition-all duration-500`}
              >
                <div
                  className={`space-y-4 text-sm sm:text-base leading-relaxed text-justify ${
                    darkMode ? 'text-[#E8DDCC]' : 'text-[#1E3A30]'
                  }`}
                >
                  {PORTFOLIO_DATA.about.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div
                className={`thunder-hover ${cardSurface} relative w-full overflow-hidden rounded-[28px] border p-5 sm:p-6 transition-all duration-500`}
              >
                <div className="flex flex-col gap-3">
                  {aboutSocialLinks.map((social) => {
                    const SocialIcon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/social relative block w-full"
                      >
                        <div
                          className={`${nestedSurface} relative flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 group-hover/social:-translate-y-0.5 ${
                            darkMode
                              ? 'text-[#F5EFE6] group-hover/social:border-[#C084FC]'
                              : 'text-[#0F2A22] group-hover/social:border-[#7E22CE]'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                                darkMode
                                  ? 'bg-[#9333EA]/25 text-[#D8B4FE] group-hover/social:bg-[#34D399] group-hover/social:text-[#05130E]'
                                  : 'bg-[#F3E8FF] text-[#7E22CE] group-hover/social:bg-[#15803D] group-hover/social:text-[#FAF6F0]'
                              }`}
                            >
                              <SocialIcon size={16} />
                            </div>
                            <span className="text-xs sm:text-sm font-semibold leading-tight">
                              {social.label}
                            </span>
                          </div>

                          <ArrowUpRight
                            size={16}
                            className={`transition-transform duration-300 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 ${
                              darkMode ? 'text-[#6EE7B7]' : 'text-[#15803D]'
                            }`}
                          />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 3D MUSEUM EXHIBITION (PHOTOS 7–20) + CEBU HIGHLIGHTS BELOW (1–6)      */}
        {/* ===================================================================== */}
        <section
          id="experience"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#1A3D31]' : 'border-[#D5C5AF]'
          }`}
        >
          {/* Section Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div
                className={`flex items-center gap-2 mb-2 ${
                  darkMode ? 'text-[#6EE7B7]' : 'text-[#15803D]'
                }`}
              >
                <Briefcase size={20} />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  3D Museum Exhibition
                </span>
              </div>
              <h3
                className={`text-2xl font-bold sm:text-3xl ${
                  darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
                }`}
              >
                Journey & Experience
              </h3>
            </div>

            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${
                darkMode
                  ? 'border-[#C084FC]/40 bg-[#0B221A] text-[#D8B4FE]'
                  : 'border-[#7E22CE]/30 bg-[#FDF9F3] text-[#6B21A8]'
              }`}
            >
              <MoveVertical size={14} className="animate-bounce" />
              <span>Scroll down to walk through • Click any wall frame to inspect</span>
            </div>
          </div>

          {/* Experience Overview Card */}
          <div
            className={`thunder-hover ${cardSurface} mb-10 rounded-[26px] border p-6 sm:p-7 transition-all duration-300`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h4
                className={`text-lg sm:text-xl font-bold ${
                  darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
                }`}
              >
                {primaryExperience.role}
              </h4>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                  darkMode
                    ? 'bg-[#9333EA]/25 text-[#D8B4FE]'
                    : 'bg-[#F3E8FF] text-[#6B21A8]'
                }`}
              >
                {primaryExperience.period}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
              <p
                className={`text-sm font-medium ${
                  darkMode ? 'text-[#6EE7B7]' : 'text-[#15803D]'
                }`}
              >
                {primaryExperience.organization}
              </p>
              <span
                className={`inline-flex items-center gap-1 text-xs ${
                  darkMode ? 'text-[#D6CBB8]' : 'text-[#4B6359]'
                }`}
              >
                <MapPin size={13} />
                {primaryExperience.location}
              </span>
            </div>

            <p
              className={`text-sm sm:text-base leading-relaxed ${
                darkMode ? 'text-[#E8DDCC]' : 'text-[#1E3A30]'
              }`}
            >
              {primaryExperience.description}
            </p>
          </div>

          {/* 1. ZERO-LAG GPU 3D MUSEUM WALKTHROUGH (PHOTOS 7 TO 20) */}
          <div ref={museumTrackRef} className="relative h-[740vh] w-full">
            <div
              onMouseMove={handleMuseumMouseMove}
              onMouseLeave={handleMuseumMouseLeave}
              className={`sticky top-20 h-[82vh] min-h-[540px] w-full overflow-hidden rounded-[32px] border shadow-2xl ${
                darkMode
                  ? 'border-[#2E5B4A] bg-[#04100C] shadow-[0_28px_70px_rgba(2,10,8,0.85)]'
                  : 'border-[#CBB89E] bg-[#E8DEC9] shadow-[0_24px_60px_rgba(15,42,34,0.18)]'
              }`}
            >
              {/* Top HUD inside Museum Viewport */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 p-4 sm:p-6">
                <div
                  className={`pointer-events-auto flex shrink-0 items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-lg ${
                    darkMode
                      ? 'border-[#2E5B4A] bg-[#0B221A]/95 text-[#F5EFE6]'
                      : 'border-[#D5C5AF] bg-[#FDF9F3]/95 text-[#0F2A22]'
                  }`}
                >
                  <Compass size={14} className={darkMode ? 'text-[#6EE7B7]' : 'text-[#15803D]'} />
                  <span>
                    Cebu Wing • Exhibit {String(activeWingIndex + 7).padStart(2, '0')} / 20
                  </span>
                </div>

                {/* Quick Exhibit Jump Pills (07 - 20) */}
                <div className="pointer-events-auto hidden md:flex max-w-[60%] items-center gap-1.5 overflow-x-auto py-1 px-1">
                  {museumPhotos.map((item, idx) => (
                    <button
                      key={item.src + idx}
                      type="button"
                      onClick={() => scrollToExhibit(idx)}
                      className={`h-7 w-7 shrink-0 rounded-full border text-[11px] font-bold transition-colors ${
                        activeWingIndex === idx
                          ? 'scale-110 border-[#C084FC] bg-[#7E22CE] text-[#F5EFE6] shadow-[0_0_14px_rgba(168,85,247,0.75)]'
                          : darkMode
                          ? 'border-[#2E5B4A] bg-[#0B221A]/90 text-[#D6CBB8] hover:border-[#6EE7B7]'
                          : 'border-[#D5C5AF] bg-[#FDF9F3]/90 text-[#1E3A30] hover:border-[#7E22CE]'
                      }`}
                    >
                      {idx + 7}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Perspective Corridor Viewport */}
              <div
                style={{ perspective: '920px' }}
                className="relative flex h-full w-full items-center justify-center overflow-hidden"
              >
                {/* Hardware-Accelerated Camera World Transform (Zero-Lag CSS Variables) */}
                <div
                  ref={museumWorldRef}
                  style={{
                    transformStyle: 'preserve-3d',
                    willChange: 'transform',
                    '--cam-z': '0px',
                    '--tilt-x': '0deg',
                    '--tilt-y': '0deg',
                    transform:
                      'rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) translateZ(var(--cam-z))',
                  }}
                  className="relative h-full w-full"
                >
                  {/* Museum Corridor Floor */}
                  <div
                    style={{
                      transform: 'rotateX(90deg) translateZ(-230px) translateY(-4800px)',
                      transformStyle: 'preserve-3d',
                    }}
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[11500px] w-[1100px] -translate-x-1/2 -translate-y-1/2 border-x ${
                      darkMode
                        ? 'border-[#34D399]/25 bg-gradient-to-b from-[#071D16] via-[#0B291F] to-[#04100C]'
                        : 'border-[#15803D]/25 bg-gradient-to-b from-[#DDD0BA] via-[#EFE5D6] to-[#D4C4AB]'
                    }`}
                  >
                    {/* Center Purple & Emerald Runner Carpet */}
                    <div
                      className={`mx-auto h-full w-[260px] border-x ${
                        darkMode
                          ? 'border-[#C084FC]/35 bg-gradient-to-b from-[#231338] via-[#171226] to-[#0D0A17]'
                          : 'border-[#7E22CE]/30 bg-gradient-to-b from-[#E9D5FF] via-[#F3E8FF] to-[#DDD6FE]'
                      }`}
                    />
                  </div>

                  {/* Museum Ceiling */}
                  <div
                    style={{
                      transform: 'rotateX(-90deg) translateZ(-240px) translateY(4800px)',
                    }}
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[11500px] w-[1100px] -translate-x-1/2 -translate-y-1/2 ${
                      darkMode
                        ? 'bg-gradient-to-b from-[#04100C] via-[#081F17] to-[#04100C]'
                        : 'bg-gradient-to-b from-[#F5EDE1] via-[#FDF9F3] to-[#EFE5D6]'
                    }`}
                  />

                  {/* Left & Right Museum Corridor Walls */}
                  <div
                    style={{
                      transform: 'translateX(-550px) rotateY(90deg) translateZ(0px)',
                    }}
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[11500px] -translate-x-1/2 -translate-y-1/2 ${
                      darkMode
                        ? 'bg-gradient-to-r from-[#061812] via-[#0C291F] to-[#04100C]'
                        : 'bg-gradient-to-r from-[#EFE5D6] via-[#F9F4EC] to-[#E5D7C3]'
                    }`}
                  />
                  <div
                    style={{
                      transform: 'translateX(550px) rotateY(-90deg) translateZ(0px)',
                    }}
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[11500px] -translate-x-1/2 -translate-y-1/2 ${
                      darkMode
                        ? 'bg-gradient-to-l from-[#061812] via-[#0C291F] to-[#04100C]'
                        : 'bg-gradient-to-l from-[#EFE5D6] via-[#F9F4EC] to-[#E5D7C3]'
                    }`}
                  />

                  {/* Framed Gallery Exhibits Mounted Along Left & Right Walls (Photos 7 - 20) */}
                  {museumPhotos.map((photo, idx) => {
                    const isLeftWall = idx % 2 === 0;
                    const zPos = -idx * frameSpacing - 180;
                    const imgKey = `museum-${idx}`;
                    const hasError = failedImages[imgKey];

                    return (
                      <div
                        key={photo.src + idx}
                        style={{
                          transformStyle: 'preserve-3d',
                          transform: `translate3d(${isLeftWall ? -345 : 345}px, -12px, ${zPos}px) rotateY(${
                            isLeftWall ? 58 : -58
                          }deg)`,
                        }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      >
                        {/* Clickable Ornate Museum Frame (GPU-Friendly Single Shadow) */}
                        <button
                          type="button"
                          onClick={() => openLightbox(museumPhotos, idx, '3D Museum Exhibition (Exhibits 07–20)')}
                          aria-label={`Inspect ${photo.title || `Cebu Exhibit ${idx + 7}`} full screen`}
                          className={`group/frame relative block w-[270px] sm:w-[320px] cursor-pointer rounded-2xl border-[6px] p-2.5 text-left shadow-xl transition-transform duration-300 hover:scale-[1.03] focus:outline-none ${
                            darkMode
                              ? 'border-[#C8B696] bg-[#0B221A] hover:border-[#C084FC]'
                              : 'border-[#14532D] bg-[#FDF9F3] hover:border-[#7E22CE]'
                          }`}
                        >
                          {/* Inner Beige Matting */}
                          <div className="overflow-hidden rounded-xl border border-[#D5C5AF] bg-[#F5EDE1] p-1.5">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#061812]">
                              {!hasError ? (
                                <img
                                  src={photo.src}
                                  alt={photo.title || `Cebu exhibit ${idx + 7}`}
                                  loading={idx < 4 ? 'eager' : 'lazy'}
                                  decoding="async"
                                  onError={() =>
                                    setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                                  }
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[#E8DDCC]">
                                  <Camera size={24} className="mb-1.5 text-[#6EE7B7]" />
                                  <span className="text-xs font-semibold">{photo.src}</span>
                                </div>
                              )}

                              <span className="absolute bottom-2 right-2 rounded-full bg-[#05130E]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F5EFE6] opacity-90 transition-colors group-hover/frame:bg-[#7E22CE]">
                                Click to Expand
                              </span>
                            </div>
                          </div>

                          {/* Brass / Purple Museum Plaque */}
                          <div
                            className={`mt-2.5 rounded-xl border px-3 py-2 ${
                              darkMode
                                ? 'border-[#2E5B4A] bg-[#071913] text-[#F5EFE6]'
                                : 'border-[#DFD2BF] bg-[#F5EDE1] text-[#0F2A22]'
                            }`}
                          >
                            <p
                              className={`text-[10px] font-bold uppercase tracking-widest ${
                                darkMode ? 'text-[#D8B4FE]' : 'text-[#7E22CE]'
                              }`}
                            >
                              {photo.location || 'Cebu City'}
                            </p>
                            <p className="mt-0.5 truncate text-xs font-extrabold">
                              {photo.title || `Exhibit ${String(idx + 7).padStart(2, '0')}`}
                            </p>
                          </div>
                        </button>
                      </div>
                    );
                  })}

                  {/* End-of-Hallway Monument Wall */}
                  <div
                    style={{
                      transform: `translate3d(0px, -10px, ${
                        -museumPhotos.length * frameSpacing - 260
                      }px)`,
                    }}
                    className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div
                      className={`w-[320px] sm:w-[420px] rounded-3xl border-2 p-6 text-center shadow-2xl ${
                        darkMode
                          ? 'border-[#C084FC]/60 bg-[#0B221A] text-[#F5EFE6]'
                          : 'border-[#7E22CE]/45 bg-[#FDF9F3] text-[#0F2A22]'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-bold uppercase tracking-[0.28em] ${
                          darkMode ? 'text-[#6EE7B7]' : 'text-[#15803D]'
                        }`}
                      >
                        End of 3D Exhibition
                      </p>
                      <h4 className="mt-2 text-lg sm:text-xl font-extrabold">
                        Cebu IT Immersion 2026
                      </h4>
                      <p
                        className={`mt-1.5 text-xs ${
                          darkMode ? 'text-[#D6CBB8]' : 'text-[#4B6359]'
                        }`}
                      >
                        Scroll below to view the 6 Featured Cebu Highlights
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Progress Bar inside Museum Viewport */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-2 p-4 sm:p-5">
                <div
                  className={`w-full max-w-md overflow-hidden rounded-full border p-0.5 ${
                    darkMode
                      ? 'border-[#2E5B4A] bg-[#0B221A]/95'
                      : 'border-[#D5C5AF] bg-[#FDF9F3]/95'
                  }`}
                >
                  <div
                    ref={museumProgressBarRef}
                    style={{ width: '0%' }}
                    className="h-1.5 rounded-full bg-gradient-to-r from-[#10B981] via-[#9333EA] to-[#D8B4FE]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. CEBU HIGHLIGHTS GRID BELOW THE 3D MUSEUM (PHOTOS 1 TO 6) */}
          <div
            className={`thunder-hover ${cardSurface} mt-12 rounded-[30px] border p-6 sm:p-8 transition-all duration-300`}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Camera
                  size={18}
                  className={darkMode ? 'text-[#C084FC]' : 'text-[#7E22CE]'}
                />
                <h4
                  className={`text-base sm:text-lg font-extrabold tracking-tight ${
                    darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
                  }`}
                >
                  Cebu Highlights
                </h4>
              </div>

              <button
                type="button"
                onClick={() => openLightbox(highlightPhotos, 0, 'Cebu Highlights (01–06)')}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  darkMode
                    ? 'border-[#C084FC]/45 bg-[#112E24] text-[#D8B4FE] hover:bg-[#7E22CE] hover:text-white'
                    : 'border-[#7E22CE]/30 bg-[#F3E8FF] text-[#6B21A8] hover:bg-[#7E22CE] hover:text-white'
                }`}
              >
                <Images size={14} />
                <span>{highlightPhotos.length} Featured Highlights</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 overflow-hidden rounded-2xl">
              {highlightPhotos.map((photo, photoIdx) => {
                const imgKey = `highlight-${photoIdx}`;
                const hasError = failedImages[imgKey];

                return (
                  <button
                    key={photo.src + photoIdx}
                    type="button"
                    onClick={() => openLightbox(highlightPhotos, photoIdx, 'Cebu Highlights (01–06)')}
                    aria-label={`Open Cebu Highlight ${photoIdx + 1}`}
                    className={`group/ig relative aspect-[4/5] w-full overflow-hidden rounded-xl focus:outline-none ${
                      darkMode ? 'bg-[#071913]' : 'bg-[#EFE5D6]'
                    }`}
                  >
                    {!hasError ? (
                      <img
                        src={photo.src}
                        alt={photo.title || `Cebu Highlight ${photoIdx + 1}`}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/ig:scale-105"
                      />
                    ) : (
                      <div
                        className={`flex h-full w-full flex-col items-center justify-center p-2 text-center ${
                          darkMode ? 'text-[#D6CBB8]' : 'text-[#4B6359]'
                        }`}
                      >
                        <Camera
                          size={20}
                          className={darkMode ? 'text-[#6EE7B7]/80 mb-1.5' : 'text-[#15803D]/80 mb-1.5'}
                        />
                        <span className="text-[10px] font-medium tracking-wide opacity-80">
                          {photo.src}
                        </span>
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover/ig:bg-black/25" />

                    <div className="pointer-events-none absolute top-2 right-2 sm:top-2.5 sm:right-2.5">
                      <IgCarouselBadge />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* SKILLS SECTION                                                        */}
        {/* ===================================================================== */}
        <section
          id="skills"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#1A3D31]' : 'border-[#D5C5AF]'
          }`}
        >
          <div
            className={`mb-3 flex items-center gap-2 ${
              darkMode ? 'text-[#C084FC]' : 'text-[#7E22CE]'
            }`}
          >
            <Layers size={18} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">My Toolkit</span>
          </div>
          <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3
              className={`text-3xl font-semibold tracking-tight sm:text-4xl ${
                darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
              }`}
            >
              My Tech Stack
            </h3>
            <p
              className={`max-w-md text-sm leading-relaxed sm:text-right ${
                darkMode ? 'text-[#D6CBB8]' : 'text-[#4B6359]'
              }`}
            >
              Tools and frameworks I use to build digital experiences.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {PORTFOLIO_DATA.skills.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className={`thunder-hover ${cardSurface} relative overflow-hidden rounded-[24px] border p-5 transition-all duration-300 sm:p-6`}
              >
                <h4
                  className={`mb-5 flex items-center justify-between border-b pb-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    darkMode
                      ? 'border-[#254D3E] text-[#6EE7B7]'
                      : 'border-[#DFD2BF] text-[#15803D]'
                  }`}
                >
                  <span>{skillGroup.category}</span>
                  <span
                    className={`text-[10px] font-medium tabular-nums ${
                      darkMode ? 'text-[#D6CBB8]' : 'text-[#6E8278]'
                    }`}
                  >
                    {String(skillGroup.items.length).padStart(2, '0')}
                  </span>
                </h4>

                <div
                  className={`grid gap-4 ${
                    skillGroup.category === 'App Development'
                      ? 'mx-auto max-w-[220px] grid-cols-2 justify-items-center'
                      : 'grid-cols-3'
                  }`}
                >
                  {skillGroup.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex flex-col items-center gap-2 select-none cursor-pointer"
                    >
                      <div
                        className={`relative flex h-14 w-14 items-center justify-center rounded-[22%] border transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-active:scale-95 ${
                          darkMode
                            ? 'border-[#2E5B4A] bg-[#112E24] shadow-[0_8px_18px_rgba(2,10,8,0.55)] group-hover:border-[#C084FC] group-hover:bg-[#1E1B34] group-hover:shadow-[0_0_20px_rgba(192,132,252,0.5)]'
                            : 'border-[#DFD2BF] bg-[#F5EDE1] shadow-[0_8px_16px_rgba(15,42,34,0.08)] group-hover:border-[#7E22CE] group-hover:bg-[#EFE4FA] group-hover:shadow-[0_0_18px_rgba(126,34,206,0.28)]'
                        }`}
                      >
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className={`relative z-10 h-7 w-7 object-contain ${
                            darkMode && skill.invert ? 'invert' : ''
                          }`}
                        />
                      </div>

                      <span
                        className={`text-[11px] font-medium tracking-tight transition-colors text-center leading-tight ${
                          darkMode
                            ? 'text-[#E8DDCC] group-hover:text-[#D8B4FE]'
                            : 'text-[#0F2A22] group-hover:text-[#7E22CE]'
                        }`}
                      >
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* PROJECTS SECTION                                                      */}
        {/* ===================================================================== */}
        <section
          id="projects"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#1A3D31]' : 'border-[#D5C5AF]'
          }`}
        >
          <div
            className={`flex items-center gap-2 mb-3 ${
              darkMode ? 'text-[#6EE7B7]' : 'text-[#15803D]'
            }`}
          >
            <Code2 size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">Portfolio</span>
          </div>
          <h3
            className={`text-2xl font-bold sm:text-3xl mb-8 ${
              darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
            }`}
          >
            Featured Projects
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.projects.map((project) => (
              <div
                key={project.title}
                className={`thunder-hover ${cardSurface} group flex flex-col justify-between rounded-[26px] border p-6 transition-all duration-300 hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4
                      className={`text-lg font-bold transition ${
                        darkMode
                          ? 'text-[#F5EFE6] group-hover:text-[#D8B4FE]'
                          : 'text-[#0F2A22] group-hover:text-[#7E22CE]'
                      }`}
                    >
                      {project.title}
                    </h4>
                    <div
                      className={`flex items-center gap-2 ${
                        darkMode ? 'text-[#D6CBB8]' : 'text-[#4B6359]'
                      }`}
                    >
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`rounded-full p-1.5 transition ${
                          darkMode
                            ? 'hover:bg-[#9333EA]/25 hover:text-[#F5EFE6]'
                            : 'hover:bg-[#F3E8FF] hover:text-[#7E22CE]'
                        }`}
                        aria-label="GitHub Repository"
                      >
                        <GithubIcon size={18} />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`rounded-full p-1.5 transition ${
                          darkMode
                            ? 'hover:bg-[#9333EA]/25 hover:text-[#F5EFE6]'
                            : 'hover:bg-[#F3E8FF] hover:text-[#7E22CE]'
                        }`}
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      darkMode ? 'text-[#E8DDCC]' : 'text-[#1E3A30]'
                    }`}
                  >
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-3 py-1 rounded-full ${
                        darkMode
                          ? 'bg-[#14372B] text-[#6EE7B7]'
                          : 'bg-[#EFE5D6] text-[#14532D]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* CONTACT SECTION                                                       */}
        {/* ===================================================================== */}
        <section
          id="contact"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#1A3D31]' : 'border-[#D5C5AF]'
          }`}
        >
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div
              className={`thunder-hover ${cardSurface} order-1 rounded-[32px] border p-6 text-center transition-all duration-500 sm:p-8 md:p-10 lg:order-2`}
            >
              <h3
                className={`text-2xl font-bold sm:text-3xl ${
                  darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
                }`}
              >
                Let’s connect and build together
              </h3>
              <p
                className={`mx-auto mt-4 max-w-xl ${
                  darkMode ? 'text-[#E8DDCC]' : 'text-[#1E3A30]'
                }`}
              >
                Whether you have an internship opportunity, a project collaboration, or just want to connect, feel free to reach out!
              </p>
              <form
                onSubmit={handleContactSubmit}
                className="mx-auto mt-8 grid max-w-3xl gap-4 text-left"
              >
                <label className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                  Website
                  <input name="website" type="text" tabIndex="-1" autoComplete="off" />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5">
                    <span className={`text-xs font-medium ${darkMode ? 'text-[#E8DDCC]' : 'text-[#234338]'}`}>
                      Your name
                    </span>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className={`w-full min-w-0 rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                        darkMode
                          ? 'border-[#2E5B4A] bg-[#071913] text-[#F5EFE6] placeholder:text-[#7A9A8E] focus:border-[#C084FC] focus:ring-[#C084FC]/25'
                          : 'border-[#D5C5AF] bg-[#F5EDE1] text-[#0F2A22] placeholder:text-[#7B8B82] focus:border-[#7E22CE] focus:ring-[#7E22CE]/20'
                      }`}
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-1.5">
                    <span className={`text-xs font-medium ${darkMode ? 'text-[#E8DDCC]' : 'text-[#234338]'}`}>
                      Your email
                    </span>
                    <input
                      name="senderEmail"
                      type="email"
                      autoComplete="email"
                      required
                      className={`w-full min-w-0 rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                        darkMode
                          ? 'border-[#2E5B4A] bg-[#071913] text-[#F5EFE6] placeholder:text-[#7A9A8E] focus:border-[#C084FC] focus:ring-[#C084FC]/25'
                          : 'border-[#D5C5AF] bg-[#F5EDE1] text-[#0F2A22] placeholder:text-[#7B8B82] focus:border-[#7E22CE] focus:ring-[#7E22CE]/20'
                      }`}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="grid gap-1.5">
                  <span className={`text-xs font-medium ${darkMode ? 'text-[#E8DDCC]' : 'text-[#234338]'}`}>
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    className={`w-full min-w-0 resize-y rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                      darkMode
                        ? 'border-[#2E5B4A] bg-[#071913] text-[#F5EFE6] placeholder:text-[#7A9A8E] focus:border-[#C084FC] focus:ring-[#C084FC]/25'
                        : 'border-[#D5C5AF] bg-[#F5EDE1] text-[#0F2A22] placeholder:text-[#7B8B82] focus:border-[#7E22CE] focus:ring-[#7E22CE]/20'
                    }`}
                    placeholder="Write your message..."
                  />
                </label>
                <div className="flex flex-col items-center gap-3">
                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className={`thunder-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5 ${
                      darkMode
                        ? 'bg-[#F5EFE6] text-[#05130E] shadow-emerald-950/50 hover:bg-white'
                        : 'bg-[#14532D] text-[#FAF6F0] shadow-[#0F2A22]/25 hover:bg-[#166534]'
                    } disabled:cursor-wait disabled:opacity-60`}
                  >
                    <Mail size={17} />
                    {contactStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-center text-xs ${
                      contactStatus === 'sent'
                        ? 'text-emerald-400'
                        : contactStatus.startsWith('error:')
                        ? 'text-rose-400'
                        : darkMode
                        ? 'text-[#D6CBB8]'
                        : 'text-[#4B6359]'
                    }`}
                  >
                    {contactStatus === 'sent'
                      ? 'Your message was sent successfully.'
                      : contactStatus.startsWith('error:')
                      ? contactStatus.slice(6)
                      : 'Your message will be sent directly to my inbox.'}
                  </p>
                </div>
              </form>
            </div>

            <aside className="order-2 flex flex-col gap-3 lg:order-1">
              <div className="mb-1 px-1 text-left">
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    darkMode ? 'text-[#C084FC]' : 'text-[#7E22CE]'
                  }`}
                >
                  Get in touch
                </p>
                <h4 className={`mt-1 text-lg font-semibold ${darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'}`}>
                  Chat with me
                </h4>
              </div>
              {contactLinks.map((contact) => {
                const ContactIcon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.external ? '_blank' : undefined}
                    rel={contact.external ? 'noopener noreferrer' : undefined}
                    className={`thunder-hover ${cardSurface} flex items-center gap-4 rounded-[22px] border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 ${
                      darkMode ? 'text-[#F5EFE6]' : 'text-[#0F2A22]'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        darkMode
                          ? 'border-[#C084FC]/30 bg-[#9333EA]/20 text-[#D8B4FE]'
                          : 'border-[#7E22CE]/20 bg-[#F3E8FF] text-[#7E22CE]'
                      }`}
                    >
                      <ContactIcon size={19} />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          darkMode ? 'text-[#D6CBB8]' : 'text-[#4B6359]'
                        }`}
                      >
                        {contact.label}
                      </span>
                      <span className="mt-1 block truncate text-xs font-medium">{contact.value}</span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      className={`ml-auto shrink-0 ${darkMode ? 'text-[#6EE7B7]' : 'text-[#15803D]'}`}
                    />
                  </a>
                );
              })}
            </aside>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 border-t py-8 text-center text-sm transition-colors duration-500 ${
          darkMode
            ? 'border-[#1A3D31] text-[#D6CBB8]'
            : 'border-[#D5C5AF] text-[#4B6359]'
        }`}
      >
        <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Built with React, Vite & Tailwind CSS.</p>
      </footer>

      {/* ===================================================================== */}
      {/* FULL-SCREEN EXHIBIT VIEWER (CLICK X TO RETURN TO 3D MUSEUM)           */}
      {/* ===================================================================== */}
      {lightboxState.isOpen && activeLightboxPhoto && (
        <div
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen museum exhibit viewer"
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#04100C]/98 p-4 sm:p-6"
        >
          {/* Top Bar with Exhibit Counter & Close (X) Button */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#C084FC]/50 bg-[#0B221A] px-3.5 py-1 text-xs font-bold text-[#D8B4FE] tabular-nums">
                {lightboxState.currentIndex + 1} / {lightboxState.photos.length}
              </span>
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider text-[#E8DDCC]">
                {lightboxState.title}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close full-screen image and return to 3D museum"
              title="Back to 3D Museum"
              className="inline-flex items-center gap-2 rounded-full border border-[#C084FC]/50 bg-[#0B221A] px-3.5 py-2 text-xs font-bold text-[#F5EFE6] shadow-lg transition hover:border-[#F5EFE6] hover:bg-[#7E22CE]"
            >
              <span className="hidden sm:inline">Back to Museum</span>
              <X size={18} />
            </button>
          </div>

          {/* Center Full-Screen Artwork Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-auto flex w-full max-w-6xl items-center justify-center gap-3 sm:gap-6"
          >
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous exhibit"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2E5B4A] bg-[#0B221A] text-[#F5EFE6] transition hover:border-[#C084FC] hover:bg-[#7E22CE]"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="relative flex max-h-[76vh] w-full flex-col items-center overflow-hidden rounded-3xl border border-[#2E5B4A] bg-[#0B221A] shadow-2xl">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title || activeLightboxPhoto.caption || 'Cebu exhibit'}
                className="max-h-[65vh] w-full object-contain bg-[#04100C]"
              />

              {(activeLightboxPhoto.title ||
                activeLightboxPhoto.location ||
                activeLightboxPhoto.caption) && (
                <div className="w-full border-t border-[#254D3E] bg-[#0B221A] px-5 py-3.5 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {activeLightboxPhoto.title && (
                      <h4 className="text-sm sm:text-base font-bold text-[#F5EFE6]">
                        {activeLightboxPhoto.title}
                      </h4>
                    )}
                    {activeLightboxPhoto.location && (
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6EE7B7]">
                        <MapPin size={13} />
                        <span>{activeLightboxPhoto.location}</span>
                      </div>
                    )}
                  </div>
                  {activeLightboxPhoto.caption && (
                    <p className="mt-1 text-xs sm:text-sm text-[#E8DDCC]">
                      {activeLightboxPhoto.caption}
                    </p>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next exhibit"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2E5B4A] bg-[#0B221A] text-[#F5EFE6] transition hover:border-[#C084FC] hover:bg-[#7E22CE]"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-4xl items-center justify-center gap-2 overflow-x-auto py-2"
          >
            {lightboxState.photos.map((thumb, idx) => {
              const isActive = idx === lightboxState.currentIndex;
              return (
                <button
                  key={thumb.src + idx}
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) => ({ ...prev, currentIndex: idx }))
                  }
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    isActive
                      ? 'scale-105 border-[#C084FC] shadow-[0_0_16px_rgba(192,132,252,0.75)]'
                      : 'border-[#2E5B4A] opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={`Thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}