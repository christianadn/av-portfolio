import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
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
  Calendar,
  MapPin,
  Sparkles,
  Globe,
  RotateCw,
  CheckCircle2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Images,
  QrCode,
  Sun,
  Moon,
  Folder,
  FolderOpen,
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
        stroke="#F7F3EA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="4" y="8" width="12" height="12" rx="2.5" fill="#F7F3EA" />
    </svg>
  );
}

// Starts with "Hello" first, followed by Italy, Japan, France, and China
const HELLO_WORDS = ['Hello', 'Ciao', 'こんにちは', 'Bonjour', '你好'];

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
  experience: [
    {
      role: 'BSIT Educational Tour & Industry Immersion — Cebu City',
      organization: 'Holy Cross of Davao College',
      location: 'Cebu City, Philippines',
      period: '2026',
      description:
        'Explored Cebu’s thriving IT ecosystem, visited software engineering companies, attended industry tech talks on enterprise cloud systems and agile workflows, and captured unforgettable moments across the Queen City of the South.',
      museumPhotos: [
        {
          src: '/cebu/cebu-7.jpg',
          title: 'Archive 01 — Cebu Arrival & Tech Briefing',
          location: 'Cebu City, Philippines',
          caption: 'Kickoff session for the HCDC BSIT Educational Tour & Industry Immersion.',
        },
        {
          src: '/cebu/cebu-8.jpg',
          title: 'Archive 02 — Enterprise Cloud Briefing',
          location: 'Cebu Business Park',
          caption: 'Hands-on session exploring modern cloud infrastructure and agile product teams.',
        },
        {
          src: '/cebu/cebu-9.jpg',
          title: 'Archive 03 — Software Architecture Talk',
          location: 'Cebu City, Philippines',
          caption: 'Insights from senior engineers on scalable web applications and DevOps workflows.',
        },
        {
          src: '/cebu/cebu-10.jpg',
          title: 'Archive 04 — Engineering Lab Tour',
          location: 'Lahug Tech District',
          caption: 'Touring collaborative development pods and QA testing environments.',
        },
        {
          src: '/cebu/cebu-11.jpg',
          title: 'Archive 05 — UI/UX & Product Workshop',
          location: 'Cebu Business Park',
          caption: 'Discussing user-centered design systems and real-world product iterations.',
        },
        {
          src: '/cebu/cebu-12.jpg',
          title: 'Archive 06 — HCDC BSIT Cohort',
          location: 'Cebu City, Philippines',
          caption: 'Representing Holy Cross of Davao College during our 2026 educational tour.',
        },
        {
          src: '/cebu/cebu-13.jpg',
          title: 'Archive 07 — Tech Industry Networking',
          location: 'Cebu IT Park',
          caption: 'Connecting with Cebu-based software developers and tech leads.',
        },
        {
          src: '/cebu/cebu-14.jpg',
          title: 'Archive 08 — Innovation Hub Visit',
          location: 'Mandaue, Cebu',
          caption: 'Observing enterprise IT operations and modern digital solutions.',
        },
        {
          src: '/cebu/cebu-15.jpg',
          title: 'Archive 09 — Queen City Skyline',
          location: 'Tops Lookout, Cebu',
          caption: 'Evening overlooking the Queen City of the South after a full day of company visits.',
        },
        {
          src: '/cebu/cebu-16.jpg',
          title: 'Archive 10 — Heritage & Culture Walk',
          location: 'Downtown Cebu City',
          caption: 'Exploring Cebu’s historic landmarks alongside classmates and faculty mentors.',
        },
        {
          src: '/cebu/cebu-17.jpg',
          title: 'Archive 11 — Coastal Horizon',
          location: 'Mactan Island, Cebu',
          caption: 'Scenic break along the Mactan coastline during the educational immersion.',
        },
        {
          src: '/cebu/cebu-18.jpg',
          title: 'Archive 12 — Evening City Lights',
          location: 'Cebu Waterfront',
          caption: 'Reflecting on key takeaways from our industry visits across Metro Cebu.',
        },
        {
          src: '/cebu/cebu-19.jpg',
          title: 'Archive 13 — Team Immersion Memories',
          location: 'Cebu City, Philippines',
          caption: 'Candid moments captured with classmates during our Cebu immersion.',
        },
        {
          src: '/cebu/cebu-20.jpg',
          title: 'Archive 14 — Closing Immersion Day',
          location: 'Mactan, Cebu',
          caption: 'Wrapping up an unforgettable week of learning, networking, and inspiration.',
        },
      ],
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
  // Always starts in Light Mode (matching the Light Mode loading screen)
  const [darkMode, setDarkMode] = useState(false);
  const [activeNav, setActiveNav] = useState('#');
  const [navPulse, setNavPulse] = useState(null);
  const [navIndicator, setNavIndicator] = useState({ left: 0, width: 0 });
  const [navMerge, setNavMerge] = useState(null);
  const navRef = useRef(null);
  const navLinkRefs = useRef({});
  const navMergeTimeoutRef = useRef(null);
  const navScrollLockRef = useRef(false);
  const navScrollUnlockTimeoutRef = useRef(null);

  // Luxury Card Flip State
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // About Me ID Card Slow Slide + Continuous Biometric Scan + Reading Percentage + 1-by-1 Reveal
  const aboutSectionRef = useRef(null);
  const [aboutCardEntered, setAboutCardEntered] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanPercent, setScanPercent] = useState(0);
  const [revealedInfoCount, setRevealedInfoCount] = useState(0);
  const [stampReplayKey, setStampReplayKey] = useState(0);

  // Cebu Folder Open/Close State (cebu-7 to cebu-20, numbered 01 to 14)
  const [isCebuFolderOpen, setIsCebuFolderOpen] = useState(false);

  // Full-Screen Lightbox Gallery State
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    photos: [],
    currentIndex: 0,
    title: '',
  });
  const [failedImages, setFailedImages] = useState({});
  const [contactStatus, setContactStatus] = useState('idle');

  const navPulseTimeoutRef = useRef(null);

  const primaryExperience = PORTFOLIO_DATA.experience[0];
  const museumPhotos = primaryExperience.museumPhotos;
  const highlightPhotos = primaryExperience.highlightPhotos;

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!navScrollLockRef.current) {
          let nextActiveNav = '#';
          const sectionOffset = 140;
          navLinks.forEach((link) => {
            if (link.href === '#') return;
            const section = document.querySelector(link.href);
            if (section && section.getBoundingClientRect().top <= sectionOffset) {
              nextActiveNav = link.href;
            }
          });
          setActiveNav((current) => (current === nextActiveNav ? current : nextActiveNav));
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
  }, []);

  useEffect(() => {
    return () => {
      if (navPulseTimeoutRef.current) clearTimeout(navPulseTimeoutRef.current);
      if (navMergeTimeoutRef.current) clearTimeout(navMergeTimeoutRef.current);
      if (navScrollUnlockTimeoutRef.current) clearTimeout(navScrollUnlockTimeoutRef.current);
    };
  }, []);

  // Multilingual "Hello" Preloader States (~3 seconds total)
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isExitingLoader, setIsExitingLoader] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Hero entrance & typewriter
  const [heroVisible, setHeroVisible] = useState(false);
  const [typedTagline, setTypedTagline] = useState('');

  // Unified Warm Cream / Matte Obsidian Surface with Mouse-Hover Glow across ALL sections
  const cardSurface = darkMode
    ? 'border-[#4A473F] bg-[#171715] shadow-[0_18px_42px_rgba(0,0,0,0.65)] hover:border-[#F7F3EA]/75 hover:bg-[#211F1B] hover:shadow-[0_0_38px_rgba(232,220,202,0.28)]'
    : 'border-[#CFC5B3] bg-[#FAF7F1] shadow-[0_16px_38px_rgba(31,27,20,0.08)] hover:border-[#6F685C]/70 hover:bg-[#F5EFE2] hover:shadow-[0_0_36px_rgba(184,166,134,0.42)]';

  // Lightbox Controls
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

  // Trigger About Me ID Card Slide-In on Scroll
  useEffect(() => {
    const sectionEl = aboutSectionRef.current;
    if (!sectionEl) return undefined;

    if (!('IntersectionObserver' in window)) {
      setAboutCardEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAboutCardEntered(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  // Slow Orchestration: Slide-in (1.35s) -> Continuous Scan + Reading % -> 1-by-1 Right Side Reveal (650ms each)
  useEffect(() => {
    if (!aboutCardEntered) return undefined;

    const totalItems = 8;
    const slideDuration = 1350;
    const stepInterval = 650;
    const totalScanDuration = totalItems * stepInterval + 600;

    const timers = [];
    let rafId = null;

    const startScanTimer = window.setTimeout(() => {
      setIsScanning(true);
      const scanStartTime = performance.now();

      const updatePercent = (now) => {
        const elapsed = now - scanStartTime;
        const pct = Math.min(100, Math.round((elapsed / totalScanDuration) * 100));
        setScanPercent(pct);

        if (elapsed < totalScanDuration) {
          rafId = requestAnimationFrame(updatePercent);
        } else {
          setScanPercent(100);
          setIsScanning(false);
        }
      };

      rafId = requestAnimationFrame(updatePercent);

      for (let i = 1; i <= totalItems; i += 1) {
        const itemTimer = window.setTimeout(() => {
          setRevealedInfoCount(i);
        }, i * stepInterval);
        timers.push(itemTimer);
      }
    }, slideDuration);

    timers.push(startScanTimer);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [aboutCardEntered]);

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

  // 3-Second Multilingual "Hello" Preloader (Hello -> Ciao -> こんにちは -> Bonjour -> 你好)
  useEffect(() => {
    const countDuration = 1450;
    const exitDuration = 520;
    const startTime = performance.now();
    let frameId;
    let exitTimeout;
    let unmountTimeout;

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / countDuration, 1);
      const nextProgress = Math.min(100, Math.round(ratio * 100));
      setLoadingProgress(nextProgress);

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        exitTimeout = window.setTimeout(() => {
          setIsExitingLoader(true);
          setHeroVisible(true);
          unmountTimeout = window.setTimeout(() => {
            setIsLoading(false);
          }, exitDuration);
        }, 80);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(exitTimeout);
      window.clearTimeout(unmountTimeout);
    };
  }, []);

  const currentHelloIndex = Math.min(
    HELLO_WORDS.length - 1,
    Math.floor((loadingProgress / 100) * HELLO_WORDS.length)
  );
  const activeHelloWord = HELLO_WORDS[currentHelloIndex];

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
    navScrollLockRef.current = true;
    if (navScrollUnlockTimeoutRef.current) {
      clearTimeout(navScrollUnlockTimeoutRef.current);
    }
    if (navRef.current) {
      const navRect = navRef.current.getBoundingClientRect();
      const linkRect = e.currentTarget.getBoundingClientRect();
      const fromX = navIndicator.left + navIndicator.width / 2;
      const toX = linkRect.left - navRect.left + linkRect.width / 2;
      setNavMerge({ key: Date.now(), fromX, toX });
      if (navMergeTimeoutRef.current) clearTimeout(navMergeTimeoutRef.current);
      navMergeTimeoutRef.current = setTimeout(() => setNavMerge(null), 520);
    }
    setActiveNav(href);
    setNavPulse(href);
    if (navPulseTimeoutRef.current) {
      clearTimeout(navPulseTimeoutRef.current);
    }
    navPulseTimeoutRef.current = setTimeout(() => setNavPulse(null), 500);

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      navScrollUnlockTimeoutRef.current = setTimeout(() => {
        navScrollLockRef.current = false;
        setActiveNav('#');
      }, 520);
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    const navbarOffset = 90;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarOffset;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 520;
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
      } else {
        navScrollLockRef.current = false;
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

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const activeLink = navLinkRefs.current[activeNav];
      const nav = navRef.current;
      if (!activeLink || !nav) return;
      const linkRect = activeLink.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      setNavIndicator({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeNav]);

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

  const aboutDossierGrid = [
    { step: 1, label: 'NAME', value: 'Christian' },
    { step: 2, label: 'AGE', value: '21 Years Old' },
    { step: 3, label: 'LOCATION', value: 'Davao City, Philippines' },
    { step: 4, label: 'INSTITUTION', value: 'Holy Cross of Davao College' },
    { step: 5, label: 'SPECIALTY', value: 'Full-Stack Web & UI/UX' },
    { step: 6, label: 'COURSE', value: 'Bachelor of Science in Information Technology' },
  ];

  const aboutSocialLinks = [
    { label: 'Facebook', href: PORTFOLIO_DATA.facebook, icon: FacebookIcon },
    { label: 'Instagram', href: PORTFOLIO_DATA.instagram, icon: InstagramIcon },
    { label: 'GitHub', href: PORTFOLIO_DATA.github, icon: GithubIcon },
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

  const activeLightboxPhoto = lightboxState.photos[lightboxState.currentIndex];

  return (
    <div
      style={{ fontFamily: "'Inter', sans-serif" }}
      className={`min-h-screen font-sans transition-colors duration-500 relative overflow-x-clip ${
        darkMode
          ? 'bg-[#0B0B0A] text-[#F7F3EA] selection:bg-[#E8DCCA]/30 selection:text-[#FFFFFF]'
          : 'bg-[#F3EEE3] text-[#171714] selection:bg-[#D8CDB8]/60 selection:text-[#11110F]'
      }`}
    >
      {/* Slow Biometric ID Scanner Sweep + Rubber Stamp Impact + Hello Pop Keyframes */}
      <style>{`
        @keyframes idCardSlowScanSweep {
          0%, 100% {
            top: 4%;
          }
          50% {
            top: 93%;
          }
        }
        .animate-id-slow-scan-beam {
          animation: idCardSlowScanSweep 2.4s ease-in-out infinite;
        }

        @keyframes verifiedStampSlam {
          0% {
            opacity: 0;
            transform: scale(2.4) rotate(-28deg);
          }
          55% {
            opacity: 1;
            transform: scale(0.88) rotate(-8deg);
          }
          75% {
            transform: scale(1.08) rotate(-14deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(-12deg);
          }
        }
        .animate-verified-stamp {
          animation: verifiedStampSlam 0.65s cubic-bezier(0.22, 1.35, 0.36, 1) forwards;
        }

        @keyframes verifiedStampShockwave {
          0% {
            opacity: 0.85;
            transform: scale(0.95);
          }
          100% {
            opacity: 0;
            transform: scale(1.75);
          }
        }
        .animate-verified-shockwave {
          animation: verifiedStampShockwave 0.75s ease-out 0.32s forwards;
        }

        @keyframes helloWordFade {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-hello-word {
          animation: helloWordFade 0.22s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* ===================================================================== */}
      {/* 3-SECOND LIGHT-MODE "HELLO" PRELOADER + CURTAIN LIFT EXIT TRANSITION  */}
      {/* ===================================================================== */}
      {isLoading && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F3EEE3] text-[#171714] select-none transition-all duration-[520ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            isExitingLoader
              ? '-translate-y-full rounded-b-[48px] shadow-[0_24px_60px_rgba(23,23,20,0.16)] pointer-events-none'
              : 'translate-y-0 rounded-b-none'
          }`}
        >
          {/* Subtle Warm Radial Glow Behind Center Greeting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[26rem] w-[26rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(216,205,184,0.65) 0%, rgba(250,247,241,0.2) 55%, transparent 75%)',
            }}
          />

          {/* Center Multilingual Greeting Only ("Hello" first -> Ciao -> こんにちは -> Bonjour -> 你好) */}
          <div
            className={`relative z-10 flex items-center justify-center px-6 text-center transition-all duration-500 ease-out ${
              isExitingLoader ? 'scale-110 opacity-0 blur-sm' : 'scale-100 opacity-100 blur-0'
            }`}
          >
            <h1
              key={activeHelloWord}
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              className="animate-hello-word text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-[#171714]"
            >
              {activeHelloWord}
            </h1>
          </div>

          {/* Elevated Lower Horizontal Loading Line (Balanced with Top Navbar Position) */}
          <div
            className={`fixed inset-x-0 bottom-8 z-20 mx-auto max-w-4xl px-6 transition-opacity duration-300 ${
              isExitingLoader ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="mb-2 flex items-center justify-end">
              <span className="tabular-nums text-xs font-bold tracking-[0.18em] text-[#171714]">
                {loadingProgress}%
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#DFD6C5]">
              <div
                style={{ width: `${loadingProgress}%` }}
                className="h-full rounded-full bg-[#171714] transition-[width] duration-50 ease-out"
              />
            </div>
          </div>
        </div>
      )}

      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {darkMode ? (
          <>
            <div
              className="animate-galaxy-spin absolute -top-1/4 -left-1/4 h-[150vmax] w-[150vmax] rounded-full opacity-90 blur-3xl"
              style={{
                background: `conic-gradient(from 45deg at 50% 50%,
                  rgba(11, 11, 10, 0.98) 0deg,
                  rgba(232, 220, 202, 0.11) 65deg,
                  rgba(255, 255, 255, 0.06) 120deg,
                  rgba(28, 27, 24, 0.92) 185deg,
                  rgba(193, 177, 148, 0.12) 250deg,
                  rgba(74, 71, 63, 0.22) 310deg,
                  rgba(11, 11, 10, 0.98) 360deg)`,
              }}
            />
            <div
              className="animate-galaxy-reverse absolute top-1/4 right-[-15%] h-[42rem] w-[42rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(232,220,202,0.16) 0%, rgba(255,255,255,0.07) 48%, transparent 72%)',
              }}
            />
            <div
              className="absolute bottom-[-15%] left-[-10%] h-[36rem] w-[36rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(232,220,202,0.14) 0%, rgba(255,255,255,0.06) 52%, transparent 75%)',
              }}
            />
          </>
        ) : (
          <>
            <div
              className="absolute -top-24 right-[8%] h-[30rem] w-[30rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(216,205,184,0.5) 0%, rgba(232,220,202,0.3) 50%, transparent 75%)',
              }}
            />
            <div
              className="absolute bottom-[-10%] left-[5%] h-[28rem] w-[28rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(232,220,202,0.45) 0%, rgba(250,247,241,0.4) 55%, transparent 75%)',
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
                ? idx % 2 === 0
                  ? 'bg-[#F7F3EA]'
                  : 'bg-[#E8DCCA]'
                : 'bg-[#6F685C]/30'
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
              darkMode ? 'bg-[#F7F3EA]/60' : 'bg-[#6F685C]/25'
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
                  ? 'bg-gradient-to-r from-transparent via-[#E8DCCA]/70 to-[#F7F3EA]'
                  : 'bg-gradient-to-r from-transparent via-[#8C7E6A]/45 to-[#171714]/65'
              }`}
            />
          </div>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* SOLID / MATTE DYNAMIC ISLAND NAVBAR (CENTER)                          */}
      {/* ===================================================================== */}
      <header className="portfolio-navbar-header fixed inset-x-0 top-5 z-50 flex items-center justify-center px-4 pointer-events-none">
        <div
          className={`portfolio-navbar-shell pointer-events-auto relative flex w-fit items-center gap-1 rounded-full border px-3 py-2 ${
            darkMode
              ? 'border-[#6C6658]/55 bg-[#11110F] shadow-[0_12px_32px_rgba(0,0,0,0.72)]'
              : 'border-[#BEB3A0] bg-[#FAF7F1] shadow-[0_12px_32px_rgba(31,27,20,0.14)]'
          }`}
        >
          <nav ref={navRef} className="relative hidden md:flex items-center gap-1">
            <span
              aria-hidden="true"
              className={`portfolio-nav-morph absolute top-0 bottom-0 z-0 rounded-full ${
                darkMode
                  ? 'bg-[#E8DCCA] shadow-[0_4px_16px_rgba(232,220,202,0.38)]'
                  : 'bg-[#24231F] shadow-[0_4px_14px_rgba(36,35,31,0.24)]'
              }`}
              style={{
                left: `${navIndicator.left}px`,
                width: `${navIndicator.width}px`,
              }}
            />
            {navMerge && (
              <span
                key={navMerge.key}
                aria-hidden="true"
                className="portfolio-nav-merger absolute z-20"
                style={{
                  '--from-x': `${navMerge.fromX}px`,
                  '--to-x': `${navMerge.toX}px`,
                }}
              />
            )}
            {navLinks.map((link) => {
              const isActive = activeNav === link.href;
              const isPulsing = navPulse === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  ref={(element) => {
                    navLinkRefs.current[link.href] = element;
                  }}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300 active:scale-95 ${
                    isPulsing ? 'portfolio-nav-pulse ' : ''
                  }${
                    isActive
                      ? darkMode
                        ? 'text-[#161512]'
                        : 'text-[#FFFFFF]'
                      : darkMode
                      ? 'text-[#E8DDCC]'
                      : 'text-[#2A2924]'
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
                ? 'text-[#F7F3EA] hover:bg-[#24231F]'
                : 'text-[#171714] hover:bg-[#E8DCCA]'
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
                  ? 'border-[#4A473F] bg-[#11110F]'
                  : 'border-[#CFC5B3] bg-[#FAF7F1] shadow-[#171714]/10'
              }`}
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className={`rounded-2xl px-4 py-2.5 text-center text-sm font-medium transition-all duration-300 ${
                      navPulse === link.href ? 'portfolio-nav-pulse ' : ''
                    }${
                      darkMode
                        ? `${activeNav === link.href ? 'bg-[#E8DCCA] text-[#161512]' : 'text-[#F7F3EA]'}`
                        : `${activeNav === link.href ? 'bg-[#24231F] text-[#FFFFFF]' : 'text-[#171714]'}`
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* ===================================================================== */}
      {/* TOP-RIGHT CORNER SUN & MOON THEME SWITCH                              */}
      {/* ===================================================================== */}
      <button
        type="button"
        role="switch"
        aria-checked={darkMode}
        onClick={() => setDarkMode((mode) => !mode)}
        aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        className={`fixed top-5 right-5 z-50 inline-flex h-9 w-[66px] cursor-pointer items-center justify-between rounded-full border px-2 transition-all duration-300 hover:scale-105 active:scale-95 ${
          darkMode
            ? 'border-[#6C6658]/65 bg-[#11110F] shadow-[0_10px_26px_rgba(0,0,0,0.75)] hover:border-[#F7F3EA] hover:shadow-[0_0_24px_rgba(232,220,202,0.35)]'
            : 'border-[#BEB3A0] bg-[#FAF7F1] shadow-[0_10px_26px_rgba(31,27,20,0.14)] hover:border-[#171714] hover:shadow-[0_0_24px_rgba(184,166,134,0.45)]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-1 left-1 h-[26px] w-[26px] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            darkMode
              ? 'translate-x-[30px] bg-[#E8DCCA] shadow-[0_2px_10px_rgba(232,220,202,0.45)]'
              : 'translate-x-0 bg-[#24231F] shadow-[0_2px_10px_rgba(36,35,31,0.28)]'
          }`}
        />
        <span
          className={`relative z-10 flex h-5 w-5 items-center justify-center transition-colors duration-300 ${
            !darkMode ? 'text-[#FAF7F1]' : 'text-[#9E9584]'
          }`}
        >
          <Sun size={13} strokeWidth={2.3} />
        </span>
        <span
          className={`relative z-10 flex h-5 w-5 items-center justify-center transition-colors duration-300 ${
            darkMode ? 'text-[#161512]' : 'text-[#6F685C]'
          }`}
        >
          <Moon size={13} strokeWidth={2.3} />
        </span>
      </button>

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
                } ${darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'}`}
              >
                Hi, I’m{' '}
                <span className={`font-semibold ${darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'}`}>
                  {PORTFOLIO_DATA.name}
                </span>
              </p>

              <h1
                style={{ fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" }}
                className={`mt-2.5 lg:mt-0 flex items-start justify-center lg:justify-start gap-2.5 text-2xl sm:text-4xl font-normal tracking-wide uppercase leading-tight transition-all duration-700 delay-150 ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'}`}
              >
                <GraduationCap
                  size={30}
                  className={`mt-1 shrink-0 ${darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'}`}
                />
                <span
                  className={`bg-clip-text text-transparent ${
                    darkMode
                      ? 'bg-gradient-to-r from-[#FFFFFF] via-[#E8DCCA] to-[#FFFFFF]'
                      : 'bg-gradient-to-r from-[#171714] via-[#514D43] to-[#171714]'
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
                } ${darkMode ? 'text-[#E8DCCA]/90' : 'text-[#4A473F]'}`}
              >
                <span>{typedTagline}</span>
                <span
                  aria-hidden="true"
                  className={`ml-0.5 inline-block h-4 w-[2px] align-middle animate-pulse ${
                    darkMode ? 'bg-[#E8DCCA]' : 'bg-[#171714]'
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
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'bg-[#F7F3EA] text-[#171714] shadow-black/50 hover:bg-white hover:shadow-[0_0_28px_rgba(247,243,234,0.4)]'
                      : 'bg-[#171714] text-[#F7F3EA] shadow-black/20 hover:bg-[#2B2923] hover:shadow-[0_0_28px_rgba(23,23,20,0.3)]'
                  }`}
                >
                  View My Work <ArrowUpRight size={18} />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, '#contact')}
                  className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-[#E8DCCA]/50 bg-[#171715] text-[#F7F3EA] hover:border-[#F7F3EA] hover:bg-[#24231F] hover:shadow-[0_0_26px_rgba(232,220,202,0.28)]'
                      : 'border-[#514D43]/45 bg-[#FAF7F1] text-[#171714] hover:border-[#171714] hover:bg-[#F2EBDC] hover:shadow-[0_0_26px_rgba(184,166,134,0.4)]'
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
                      className={`flex h-12 shrink-0 items-center gap-1.5 rounded-xl border px-2 shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 sm:gap-2 sm:px-3 ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#171715] text-[#E8DCCA] hover:border-[#F7F3EA] hover:bg-[#24231F] hover:text-[#FFFFFF] hover:shadow-[0_0_24px_rgba(232,220,202,0.3)]'
                          : 'border-[#CFC5B3] bg-[#FAF7F1] text-[#171714] hover:border-[#171714] hover:bg-[#F2EBDC] hover:shadow-[0_0_24px_rgba(184,166,134,0.42)]'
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
                  className={`pointer-events-none absolute -inset-2 rounded-[32px] opacity-60 blur-xl transition-all duration-500 group-hover:opacity-100 ${
                    darkMode
                      ? 'bg-gradient-to-tr from-[#E8DCCA]/30 via-[#8C7E6A]/25 to-[#F7F3EA]/25'
                      : 'bg-gradient-to-tr from-[#D8CDB8]/65 via-[#514D43]/20 to-[#FAF7F1]/70'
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
                        ? 'bg-gradient-to-br from-[#F7F3EA]/80 via-[#8C7E6A]/55 to-[#4A473F] shadow-[0_25px_55px_rgba(0,0,0,0.85)]'
                        : 'bg-gradient-to-br from-[#171714] via-[#6F685C] to-[#CFC5B3] shadow-[0_25px_55px_rgba(23,23,20,0.22)]'
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#11110F]">
                      <img
                        src={PORTFOLIO_DATA.profileImage}
                        alt={PORTFOLIO_DATA.name}
                        className="h-full w-full object-cover object-center"
                      />

                      <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 rounded-full border border-[#E8DCCA]/30 bg-[#0B0B0A]/90 px-3 py-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E8DCCA] animate-pulse" />
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[#F7F3EA]">
                          {PORTFOLIO_DATA.brandName}
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/90 to-transparent p-4 pt-12">
                        <div className="flex items-end justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C8BCA6]">
                              Developer ID
                            </p>
                            <h3 className="mt-0.5 text-base font-bold tracking-tight text-[#F7F3EA]">
                              {PORTFOLIO_DATA.name}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1.5 rounded-full border border-[#E8DCCA]/45 bg-[#171715] px-2.5 py-1 text-[10px] font-semibold text-[#E8DCCA] shadow-md transition-colors group-hover:border-[#F7F3EA] group-hover:bg-[#E8DCCA] group-hover:text-[#171714]">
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
                        ? 'bg-gradient-to-br from-[#F7F3EA]/80 via-[#8C7E6A]/55 to-[#4A473F] shadow-[0_25px_55px_rgba(0,0,0,0.9)]'
                        : 'bg-gradient-to-br from-[#171714] via-[#6F685C] to-[#CFC5B3] shadow-[0_25px_55px_rgba(23,23,20,0.25)]'
                    }`}
                  >
                    <div
                      className={`relative flex h-full w-full flex-col justify-between rounded-[26px] p-5 ${
                        darkMode
                          ? 'bg-gradient-to-b from-[#1C1B18] via-[#131311] to-[#0B0B0A] text-[#F7F3EA]'
                          : 'bg-gradient-to-b from-[#FAF7F1] via-[#F3EEE3] to-[#EAE2D3] text-[#171714]'
                      }`}
                    >
                      <div
                        className={`flex items-center justify-between border-b pb-3 ${
                          darkMode ? 'border-[#E8DCCA]/15' : 'border-[#CFC5B3]'
                        }`}
                      >
                        <div>
                          <span
                            className={`text-[9px] font-bold uppercase tracking-[0.26em] ${
                              darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                            }`}
                          >
                            Personal Dossier
                          </span>
                          <h3
                            className={`text-sm font-extrabold tracking-wide ${
                              darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                            }`}
                          >
                            {PORTFOLIO_DATA.name}
                          </h3>
                        </div>
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-extrabold tracking-wider ${
                            darkMode
                              ? 'border-[#E8DCCA]/40 bg-[#24231F] text-[#E8DCCA]'
                              : 'border-[#514D43]/40 bg-[#E8DCCA] text-[#171714]'
                          }`}
                        >
                          {PORTFOLIO_DATA.brandName}
                        </div>
                      </div>

                      <div className="my-auto space-y-2.5 py-2">
                        {cardDossierItems.map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <div
                              key={item.label}
                              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors ${
                                darkMode
                                  ? 'border-[#4A473F] bg-[#171715] hover:border-[#E8DCCA]/70 hover:bg-[#24231F]'
                                  : 'border-[#CFC5B3] bg-[#FAF7F1] hover:border-[#514D43] hover:bg-[#E8DCCA]/60'
                              }`}
                            >
                              <div
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                  darkMode
                                    ? 'bg-[#E8DCCA]/15 text-[#E8DCCA]'
                                    : 'bg-[#E8DCCA] text-[#171714]'
                                }`}
                              >
                                <ItemIcon size={14} />
                              </div>
                              <div className="min-w-0 flex-1 text-left">
                                <p
                                  className={`text-[9px] font-semibold uppercase tracking-wider ${
                                    darkMode ? 'text-[#B5AA96]' : 'text-[#514D43]'
                                  }`}
                                >
                                  {item.label}
                                </p>
                                <p
                                  className={`truncate text-xs font-semibold ${
                                    darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                                  }`}
                                >
                                  {item.value}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div
                        className={`flex items-center justify-between border-t pt-2.5 ${
                          darkMode ? 'border-[#E8DCCA]/15' : 'border-[#CFC5B3]'
                        }`}
                      >
                        <div
                          className={`flex items-center gap-1.5 text-[10px] font-semibold ${
                            darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'
                          }`}
                        >
                          <CheckCircle2 size={12} />
                          <span>{PORTFOLIO_DATA.personalInfo.status}</span>
                        </div>

                        <div
                          className={`flex items-center gap-1 text-[10px] font-semibold ${
                            darkMode
                              ? 'text-[#C8BCA6] hover:text-[#F7F3EA]'
                              : 'text-[#514D43] hover:text-[#171714]'
                          }`}
                        >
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
        {/* ABOUT ME SECTION — LANYARD BADGE (CHRISTIAN) + STAMPING VERIFIED SEAL */}
        {/* ===================================================================== */}
        <section
          id="about"
          ref={aboutSectionRef}
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#4A473F]/45' : 'border-[#CFC5B3]'
          }`}
        >
          <div className="mb-10 flex flex-col items-center text-center">
            <p className={`text-sm font-normal ${darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'}`}>
              Who Am I
            </p>
            <h3
              className={`mt-1 inline-flex items-center gap-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${
                darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
              }`}
            >
              <UserRound size={24} className={darkMode ? 'text-[#E8DCCA]' : 'text-[#514D43]'} />
              About Me
            </h3>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-[310px_1fr]">
            {/* LEFT SIDE: LANYARD ID CARD WITH "CHRISTIAN" + MICRO READING % BAR */}
            <div className="flex justify-center">
              <div
                className={`group/idcard relative w-[275px] sm:w-[295px] transition-all duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  aboutCardEntered
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-36 opacity-0 pointer-events-none'
                }`}
              >
                {/* Lanyard Strap & Metal Clasp Above Card */}
                <div className="flex flex-col items-center">
                  <div
                    aria-hidden="true"
                    className={`h-10 w-[3px] ${
                      darkMode
                        ? 'bg-gradient-to-b from-transparent via-[#8C7E6A] to-[#E8DCCA]'
                        : 'bg-gradient-to-b from-transparent via-[#A69B88] to-[#514D43]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`-mb-1.5 z-10 h-3 w-5 rounded-t-md border ${
                      darkMode
                        ? 'border-[#8C7E6A] bg-[#24231F]'
                        : 'border-[#8C7E6A] bg-[#D8CDB8]'
                    }`}
                  />
                </div>

                {/* Ambient Glow While Scanning or Hovered */}
                <div
                  className={`pointer-events-none absolute -inset-2 top-10 rounded-[30px] blur-xl transition-opacity duration-700 ${
                    isScanning ? 'opacity-90' : 'opacity-30 group-hover/idcard:opacity-85'
                  } ${
                    darkMode
                      ? 'bg-gradient-to-tr from-[#E8DCCA]/25 via-[#8C7E6A]/20 to-[#F7F3EA]/20'
                      : 'bg-gradient-to-tr from-[#D8CDB8]/60 via-[#514D43]/20 to-[#FAF7F1]/70'
                  }`}
                />

                {/* Lanyard ID Badge Body */}
                <div
                  className={`relative overflow-hidden rounded-[24px] border p-4 shadow-2xl transition-all duration-500 ${
                    darkMode
                      ? 'border-[#4A473F] bg-[#171715] text-[#F7F3EA] shadow-[0_24px_55px_rgba(0,0,0,0.85)] group-hover/idcard:border-[#F7F3EA]/70 group-hover/idcard:shadow-[0_0_38px_rgba(232,220,202,0.28)]'
                      : 'border-[#CFC5B3] bg-[#FAF7F1] text-[#171714] shadow-[0_24px_55px_rgba(23,23,20,0.16)] group-hover/idcard:border-[#6F685C]/70 group-hover/idcard:shadow-[0_0_36px_rgba(184,166,134,0.42)]'
                  }`}
                >
                  {/* Lanyard Punch Hole */}
                  <div className="mb-3 flex justify-center">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-11 rounded-full border ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#0B0B0A]'
                          : 'border-[#CFC5B3] bg-[#E8DCCA]'
                      }`}
                    />
                  </div>

                  {/* Top Badge Header: CHRISTIAN */}
                  <div className="mb-2.5 flex items-center justify-between px-0.5">
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.24em] ${
                        darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                      }`}
                    >
                      CHRISTIAN
                    </span>
                    <span
                      className={`text-[10px] font-semibold tracking-widest ${
                        darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                      }`}
                    >
                      {PORTFOLIO_DATA.brandName}
                    </span>
                  </div>

                  {/* Portrait Photo Frame with Continuous Slow Scanner */}
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[#11110F]">
                    <img
                      src={PORTFOLIO_DATA.profileImage}
                      alt="Christian"
                      className="h-full w-full object-cover object-center"
                    />

                    {/* Viewfinder Corner Brackets */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-2.5 transition-opacity duration-700 ${
                        isScanning ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <span className="absolute top-0 left-0 h-4 w-4 rounded-tl border-t-2 border-l-2 border-[#F7F3EA]" />
                      <span className="absolute top-0 right-0 h-4 w-4 rounded-tr border-t-2 border-r-2 border-[#F7F3EA]" />
                      <span className="absolute bottom-0 left-0 h-4 w-4 rounded-bl border-b-2 border-l-2 border-[#F7F3EA]" />
                      <span className="absolute bottom-0 right-0 h-4 w-4 rounded-br border-b-2 border-r-2 border-[#F7F3EA]" />
                    </div>

                    {/* Slow Laser Scan Line */}
                    {isScanning && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-[#E8DCCA]/10" />
                        <div className="animate-id-slow-scan-beam absolute inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent shadow-[0_0_16px_3px_rgba(232,220,202,0.95)]">
                          <div className="h-9 w-full -translate-y-4 bg-gradient-to-b from-transparent via-[#E8DCCA]/30 to-transparent" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Name & QR Code Row */}
                  <div className="mt-3.5 flex items-center justify-between gap-2 px-0.5">
                    <div className="text-left">
                      <h4
                        className={`text-xl font-extrabold leading-none tracking-tight ${
                          darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                        }`}
                      >
                        Christian
                      </h4>
                      <p
                        className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                          darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                        }`}
                      >
                        BSIT Developer
                      </p>
                    </div>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#24231F] text-[#E8DCCA]'
                          : 'border-[#CFC5B3] bg-[#EEE6D7] text-[#171714]'
                      }`}
                    >
                      <QrCode size={24} strokeWidth={1.75} />
                    </div>
                  </div>

                  {/* Status Pill & ID Number */}
                  <div className="mt-3 flex items-center justify-between px-0.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] font-semibold ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#24231F] text-[#E8DCCA]'
                          : 'border-[#CFC5B3] bg-[#EEE6D7] text-[#171714]'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Open for Internships
                    </span>
                    <span
                      className={`text-[9px] font-semibold tracking-wider ${
                        darkMode ? 'text-[#B5AA96]' : 'text-[#6F685C]'
                      }`}
                    >
                      ID 2026
                    </span>
                  </div>

                  {/* Tiny Bottom Reading Indicator & Percentage Bar */}
                  <div
                    className={`mt-3 border-t pt-2 transition-opacity duration-500 ${
                      darkMode ? 'border-[#4A473F]/60' : 'border-[#CFC5B3]/80'
                    } ${aboutCardEntered ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.2em]">
                      <span
                        className={`flex items-center gap-1 ${
                          isScanning
                            ? darkMode
                              ? 'text-[#E8DCCA]'
                              : 'text-[#171714]'
                            : darkMode
                            ? 'text-emerald-400'
                            : 'text-emerald-700'
                        }`}
                      >
                        <span
                          className={`h-1 w-1 rounded-full ${
                            isScanning
                              ? 'bg-amber-400 animate-ping'
                              : 'bg-emerald-400'
                          }`}
                        />
                        {isScanning ? 'Reading...' : 'Verified'}
                      </span>
                      <span
                        className={`tabular-nums font-semibold ${
                          darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                        }`}
                      >
                        {scanPercent}%
                      </span>
                    </div>

                    <div
                      className={`mt-1 h-[2px] w-full overflow-hidden rounded-full ${
                        darkMode ? 'bg-[#2A2823]' : 'bg-[#E2D8C5]'
                      }`}
                    >
                      <div
                        style={{ width: `${scanPercent}%` }}
                        className={`h-full rounded-full transition-all duration-150 ${
                          isScanning
                            ? darkMode
                              ? 'bg-[#E8DCCA]'
                              : 'bg-[#171714]'
                            : 'bg-emerald-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: DOSSIER FIELDS + STAMPING VERIFIED SEAL */}
            <div className="flex flex-col justify-center text-left">
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {aboutDossierGrid.map((field) => {
                  const isShown = revealedInfoCount >= field.step;
                  return (
                    <div
                      key={field.label}
                      className={`transition-all duration-700 ease-out ${
                        isShown
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-4 opacity-0 pointer-events-none'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-bold uppercase tracking-[0.22em] ${
                          darkMode ? 'text-[#B5AA96]' : 'text-[#6F685C]'
                        }`}
                      >
                        • {field.label}
                      </p>
                      <p
                        className={`mt-1 text-base sm:text-lg font-semibold leading-snug ${
                          darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                        }`}
                      >
                        {field.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div
                className={`my-6 h-[1px] w-full transition-opacity duration-700 ${
                  darkMode ? 'bg-[#4A473F]/55' : 'bg-[#CFC5B3]'
                } ${revealedInfoCount >= 7 ? 'opacity-100' : 'opacity-0'}`}
              />

              {/* Item 7: Identity Verified + Physical Rubber Stamp Seal Animation */}
              <div
                className={`flex flex-col justify-between gap-5 sm:flex-row sm:items-end transition-opacity duration-500 ${
                  revealedInfoCount >= 7
                    ? 'opacity-100'
                    : 'opacity-0 pointer-events-none'
                }`}
              >
                <div
                  className={`max-w-lg transition-transform duration-700 ease-out ${
                    revealedInfoCount >= 7 ? 'translate-y-0' : 'translate-y-4'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <h4
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                        darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                      }`}
                    >
                      Identity Verified
                    </h4>
                  </div>

                  <p
                    className={`mt-3 text-justify text-xs sm:text-sm leading-relaxed ${
                      darkMode ? 'text-[#E8DCCA]/90' : 'text-[#3B3932]'
                    }`}
                  >
                    {PORTFOLIO_DATA.about[0]}
                  </p>
                </div>

                {revealedInfoCount >= 7 && (
                  <button
                    key={stampReplayKey}
                    type="button"
                    onClick={() => setStampReplayKey((prev) => prev + 1)}
                    title="Click to re-stamp verification seal"
                    aria-label="Identity Verified Stamp Seal"
                    className="animate-verified-stamp group/stamp relative flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center self-start sm:self-end focus:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`animate-verified-shockwave pointer-events-none absolute inset-0 rounded-full border-2 ${
                        darkMode ? 'border-emerald-400/70' : 'border-emerald-600/60'
                      }`}
                    />

                    <div
                      className={`relative flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed p-1.5 transition-transform duration-200 group-hover/stamp:scale-105 ${
                        darkMode
                          ? 'border-emerald-400/80 bg-emerald-500/10 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.22)]'
                          : 'border-emerald-700/80 bg-emerald-600/10 text-emerald-800 shadow-[0_6px_18px_rgba(4,120,87,0.16)]'
                      }`}
                    >
                      <div
                        className={`flex h-full w-full flex-col items-center justify-center rounded-full border ${
                          darkMode ? 'border-emerald-400/45' : 'border-emerald-700/45'
                        }`}
                      >
                        <CheckCircle2 size={18} strokeWidth={2.4} />
                        <span className="mt-0.5 text-[7px] font-extrabold uppercase tracking-[0.2em]">
                          VERIFIED
                        </span>
                        <span className="text-[6px] font-bold uppercase tracking-[0.16em] opacity-80">
                          
                        </span>
                      </div>
                    </div>
                  </button>
                )}
              </div>

              {/* Item 8: Social Links Row */}
              <div
                className={`mt-6 flex flex-wrap items-center gap-3 transition-all duration-700 ease-out ${
                  revealedInfoCount >= 8
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0 pointer-events-none'
                }`}
              >
                {aboutSocialLinks.map((social) => {
                  const SocialIcon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group/social inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#171715] text-[#F7F3EA] hover:border-[#F7F3EA] hover:bg-[#24231F] hover:shadow-[0_0_22px_rgba(232,220,202,0.28)]'
                          : 'border-[#CFC5B3] bg-[#FAF7F1] text-[#171714] hover:border-[#171714] hover:bg-[#E8DCCA] hover:shadow-[0_0_22px_rgba(184,166,134,0.4)]'
                      }`}
                    >
                      <SocialIcon size={14} />
                      <span>{social.label}</span>
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-300 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* JOURNEY & EXPERIENCE — ALIGNED WARM BEIGE / MATTE OBSIDIAN + GLOW     */}
        {/* ===================================================================== */}
        <section
          id="experience"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#4A473F]/45' : 'border-[#CFC5B3]'
          }`}
        >
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div
                className={`flex items-center gap-2 mb-2 ${
                  darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                }`}
              >
                <Briefcase size={20} />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  Educational Tour &amp; Immersion
                </span>
              </div>
              <h3
                className={`text-2xl font-bold sm:text-3xl ${
                  darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                }`}
              >
                Journey & Experience
              </h3>
            </div>
          </div>

          {/* Experience Summary Card */}
          <div
            className={`${cardSurface} mb-10 rounded-[26px] border p-6 sm:p-7 transition-all duration-300`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h4
                className={`text-lg sm:text-xl font-bold ${
                  darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                }`}
              >
                {primaryExperience.role}
              </h4>
              <span
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${
                  darkMode
                    ? 'border-[#4A473F] bg-[#24231F] text-[#E8DCCA]'
                    : 'border-[#CFC5B3] bg-[#EEE6D7] text-[#171714]'
                }`}
              >
                {primaryExperience.period}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
              <p
                className={`text-sm font-semibold ${
                  darkMode ? 'text-[#E8DCCA]' : 'text-[#3B3932]'
                }`}
              >
                {primaryExperience.organization}
              </p>
              <span
                className={`inline-flex items-center gap-1 text-xs ${
                  darkMode ? 'text-[#B5AA96]' : 'text-[#514D43]'
                }`}
              >
                <MapPin size={13} />
                {primaryExperience.location}
              </span>
            </div>

            <p
              className={`text-sm sm:text-base leading-relaxed ${
                darkMode ? 'text-[#E8DCCA]/90' : 'text-[#3B3932]'
              }`}
            >
              {primaryExperience.description}
            </p>
          </div>

          {/* INTERACTIVE PHOTO FOLDER: CEBU-7.JPG TO CEBU-20.JPG (NUMBERED 01–14) */}
          <div
            className={`${cardSurface} rounded-[30px] border p-6 sm:p-8 transition-all duration-300`}
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              {/* Left: Interactive 3D Stacked Folder Graphic */}
              <div className="flex flex-col items-center sm:flex-row sm:items-center gap-6">
                <button
                  type="button"
                  onClick={() => setIsCebuFolderOpen((prev) => !prev)}
                  aria-expanded={isCebuFolderOpen}
                  aria-label="Toggle Cebu Tour Folder (01 to 14)"
                  className="group/folder relative flex h-40 w-52 shrink-0 cursor-pointer flex-col justify-end focus:outline-none"
                >
                  {/* Folder Back Tab */}
                  <div
                    className={`absolute top-2 left-0 h-8 w-24 rounded-t-2xl border-t border-x transition-colors duration-300 ${
                      darkMode
                        ? 'border-[#5C574B] bg-[#26241F] group-hover/folder:border-[#E8DCCA]/70'
                        : 'border-[#BDB29F] bg-[#E5DBC8] group-hover/folder:border-[#514D43]'
                    }`}
                  />

                  {/* Folder Back Plate */}
                  <div
                    className={`absolute inset-x-0 top-6 bottom-0 rounded-2xl border transition-colors duration-300 ${
                      darkMode
                        ? 'border-[#5C574B] bg-[#1F1D19] group-hover/folder:border-[#E8DCCA]/70'
                        : 'border-[#BDB29F] bg-[#EFE7D8] group-hover/folder:border-[#514D43]'
                    }`}
                  />

                  {/* Peeking Stacked Photos Inside Folder (cebu-7, cebu-8, cebu-9) */}
                  <div className="pointer-events-none absolute inset-x-3 top-3 bottom-4">
                    {[
                      {
                        photo: museumPhotos[2],
                        rotate: '-rotate-6 -translate-x-2',
                        hoverRotate: 'group-hover/folder:-rotate-12 group-hover/folder:-translate-y-3',
                      },
                      {
                        photo: museumPhotos[1],
                        rotate: 'rotate-6 translate-x-2',
                        hoverRotate: 'group-hover/folder:rotate-12 group-hover/folder:-translate-y-3.5',
                      },
                      {
                        photo: museumPhotos[0],
                        rotate: 'rotate-0',
                        hoverRotate: 'group-hover/folder:-translate-y-4 group-hover/folder:scale-105',
                      },
                    ].map((stack, sIdx) => (
                      <div
                        key={stack.photo.src}
                        className={`absolute inset-x-2 top-0 h-24 overflow-hidden rounded-xl border-2 shadow-md transition-all duration-300 ${
                          stack.rotate
                        } ${stack.hoverRotate} ${
                          isCebuFolderOpen ? '-translate-y-4' : ''
                        } ${
                          darkMode
                            ? 'border-[#E8DCCA]/80 bg-[#11110F]'
                            : 'border-[#FAF7F1] bg-[#E8DCCA]'
                        }`}
                      >
                        <img
                          src={stack.photo.src}
                          alt={stack.photo.title}
                          className="h-full w-full object-cover"
                        />
                        {sIdx === 2 && (
                          <span className="absolute top-1.5 right-1.5 rounded-full bg-[#0B0B0A]/85 px-2 py-0.5 text-[9px] font-bold text-[#F7F3EA]">
                            01–14
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Folder Front Flap */}
                  <div
                    className={`relative z-10 flex h-24 w-full flex-col justify-between rounded-2xl border p-3.5 text-left shadow-xl transition-all duration-300 group-hover/folder:translate-y-0.5 ${
                      darkMode
                        ? 'border-[#6C6658] bg-gradient-to-br from-[#282620] via-[#1C1B17] to-[#121210] text-[#F7F3EA] group-hover/folder:border-[#F7F3EA] group-hover/folder:shadow-[0_0_28px_rgba(232,220,202,0.3)]'
                        : 'border-[#B8AD99] bg-gradient-to-br from-[#FAF7F1] via-[#F2EBDC] to-[#E6DEC8] text-[#171714] group-hover/folder:border-[#171714] group-hover/folder:shadow-[0_0_28px_rgba(184,166,134,0.45)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {isCebuFolderOpen ? (
                        <FolderOpen
                          size={20}
                          className={darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'}
                        />
                      ) : (
                        <Folder
                          size={20}
                          className={darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'}
                        />
                      )}
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                          darkMode
                            ? 'border-[#4A473F] bg-[#171715] text-[#E8DCCA]'
                            : 'border-[#CFC5B3] bg-[#FAF7F1] text-[#171714]'
                        }`}
                      >
                        {museumPhotos.length} Photos
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-extrabold tracking-tight">
                        Cebu_Tour_Archive
                      </p>
                      <p
                        className={`text-[10px] font-medium ${
                          darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                        }`}
                      >
                        
                      </p>
                    </div>
                  </div>
                </button>

                {/* Folder Details */}
                <div className="text-center sm:text-left">
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      darkMode
                        ? 'border-[#4A473F] bg-[#24231F] text-[#E8DCCA]'
                        : 'border-[#CFC5B3] bg-[#EEE6D7] text-[#171714]'
                    }`}
                  >
                    <Images size={13} />
                    <span>Photo Folder Archive</span>
                  </div>
                  <h4
                    className={`mt-2.5 text-lg sm:text-xl font-extrabold tracking-tight ${
                      darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                    }`}
                  >
                    Cebu Immersion Photo Folder 
                  </h4>
                  <p
                    className={`mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed ${
                      darkMode ? 'text-[#E8DCCA]/85' : 'text-[#4A473F]'
                    }`}
                  >
                    All 14 documented snapshots from <code className="font-semibold">cebu</code> to{' '}
                    <code className="font-semibold"></code> Click the folder to expand all photos or launch the slideshow.
                  </p>
                </div>
              </div>

              {/* Right: Action Buttons with Glow */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-end">
                <button
                  type="button"
                  onClick={() => setIsCebuFolderOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-[#E8DCCA]/45 bg-[#24231F] text-[#F7F3EA] hover:border-[#F7F3EA] hover:bg-[#E8DCCA] hover:text-[#171714] hover:shadow-[0_0_24px_rgba(232,220,202,0.35)]'
                      : 'border-[#514D43]/40 bg-[#EEE6D7] text-[#171714] hover:border-[#171714] hover:bg-[#171714] hover:text-[#F7F3EA] hover:shadow-[0_0_24px_rgba(23,23,20,0.25)]'
                  }`}
                >
                  {isCebuFolderOpen ? <FolderOpen size={15} /> : <Folder size={15} />}
                  <span>{isCebuFolderOpen ? 'Close Folder' : 'Open Folder (14)'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openLightbox(museumPhotos, 0, 'Cebu Tour Archive Folder ')
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'bg-[#F7F3EA] text-[#171714] hover:bg-white hover:shadow-[0_0_26px_rgba(247,243,234,0.45)]'
                      : 'bg-[#171714] text-[#F7F3EA] hover:bg-[#2B2923] hover:shadow-[0_0_26px_rgba(23,23,20,0.3)]'
                  }`}
                >
                  <Camera size={15} />
                  <span>View Slideshow</span>
                </button>
              </div>
            </div>

            {/* EXPANDED FOLDER CONTENTS: CEBU-7 TO CEBU-20 GRID (DISPLAYED AS #01 TO #14) */}
            {isCebuFolderOpen && (
              <div
                className={`mt-7 border-t pt-6 ${
                  darkMode ? 'border-[#4A473F]/60' : 'border-[#CFC5B3]'
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`text-xs font-bold uppercase tracking-widest ${
                      darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                    }`}
                  >
                    Folder Contents • 01 to 14 ({museumPhotos.length} items)
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {museumPhotos.map((photo, idx) => {
                    const imgKey = `folder-cebu-${idx + 1}`;
                    const hasError = failedImages[imgKey];
                    const displayNumber = String(idx + 1).padStart(2, '0');

                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() =>
                          openLightbox(
                            museumPhotos,
                            idx,
                            'Cebu Tour Archive Folder (01–14)'
                          )
                        }
                        className={`group/item relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 ${
                          darkMode
                            ? 'border-[#4A473F] bg-[#11110F] hover:border-[#F7F3EA] hover:shadow-[0_0_26px_rgba(232,220,202,0.28)]'
                            : 'border-[#CFC5B3] bg-[#F3EEE3] hover:border-[#171714] hover:shadow-[0_0_26px_rgba(184,166,134,0.42)]'
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#11110F]">
                          {!hasError ? (
                            <img
                              src={photo.src}
                              alt={photo.title}
                              loading="lazy"
                              decoding="async"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                              }
                              className="h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center text-[#E8DCCA]">
                              <Camera size={18} className="mb-1 text-[#C8BCA6]" />
                              <span className="text-[10px] font-semibold">Photo {displayNumber}</span>
                            </div>
                          )}

                          <span className="absolute top-2 left-2 rounded-full bg-[#0B0B0A]/85 px-2 py-0.5 text-[10px] font-bold text-[#F7F3EA] tabular-nums">
                            #{displayNumber}
                          </span>
                        </div>

                        <div className="p-2.5">
                          <p
                            className={`truncate text-[11px] font-bold ${
                              darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                            }`}
                          >
                            Archive {displayNumber}
                          </p>
                          <p
                            className={`truncate text-[10px] ${
                              darkMode ? 'text-[#B5AA96]' : 'text-[#514D43]'
                            }`}
                          >
                            {photo.location}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* CEBU HIGHLIGHTS GRID (PHOTOS 1 TO 6) */}
          <div
            className={`${cardSurface} mt-10 rounded-[30px] border p-6 sm:p-8 transition-all duration-300`}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Camera
                  size={18}
                  className={darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'}
                />
                <h4
                  className={`text-base sm:text-lg font-extrabold tracking-tight ${
                    darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                  }`}
                >
                  Cebu Highlights
                </h4>
              </div>

              <button
                type="button"
                onClick={() => openLightbox(highlightPhotos, 0, 'Cebu Highlights (01–06)')}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-[#4A473F] bg-[#24231F] text-[#E8DCCA] hover:border-[#F7F3EA] hover:bg-[#E8DCCA] hover:text-[#171714] hover:shadow-[0_0_24px_rgba(232,220,202,0.32)]'
                    : 'border-[#CFC5B3] bg-[#EEE6D7] text-[#171714] hover:border-[#171714] hover:bg-[#171714] hover:text-[#F7F3EA] hover:shadow-[0_0_24px_rgba(23,23,20,0.25)]'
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
                    className={`group/ig relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-transparent transition-all duration-300 focus:outline-none ${
                      darkMode
                        ? 'bg-[#11110F] hover:border-[#F7F3EA]/70 hover:shadow-[0_0_26px_rgba(232,220,202,0.32)]'
                        : 'bg-[#E8DCCA] hover:border-[#171714]/60 hover:shadow-[0_0_26px_rgba(184,166,134,0.45)]'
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
                          darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                        }`}
                      >
                        <Camera size={20} className="mb-1.5 opacity-80" />
                        <span className="text-[10px] font-medium tracking-wide opacity-80">
                          {photo.src}
                        </span>
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover/ig:bg-black/20" />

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
        {/* SKILLS SECTION — ALIGNED COLOR + MOUSE-HOVER GLOW                     */}
        {/* ===================================================================== */}
        <section
          id="skills"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#4A473F]/45' : 'border-[#CFC5B3]'
          }`}
        >
          <div
            className={`mb-3 flex items-center gap-2 ${
              darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
            }`}
          >
            <Layers size={18} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">My Toolkit</span>
          </div>
          <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3
              className={`text-3xl font-semibold tracking-tight sm:text-4xl ${
                darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
              }`}
            >
              My Tech Stack
            </h3>
            <p
              className={`max-w-md text-sm leading-relaxed sm:text-right ${
                darkMode ? 'text-[#B5AA96]' : 'text-[#514D43]'
              }`}
            >
              Tools and frameworks I use to build digital experiences.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {PORTFOLIO_DATA.skills.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className={`${cardSurface} relative overflow-hidden rounded-[24px] border p-5 transition-all duration-300 sm:p-6`}
              >
                <h4
                  className={`mb-5 flex items-center justify-between border-b pb-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    darkMode
                      ? 'border-[#4A473F]/60 text-[#E8DCCA]'
                      : 'border-[#CFC5B3] text-[#171714]'
                  }`}
                >
                  <span>{skillGroup.category}</span>
                  <span
                    className={`text-[10px] font-medium tabular-nums ${
                      darkMode ? 'text-[#B5AA96]' : 'text-[#6F685C]'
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
                            ? 'border-[#4A473F] bg-[#24231F] shadow-[0_8px_18px_rgba(0,0,0,0.55)] group-hover:border-[#F7F3EA] group-hover:bg-[#2F2D27] group-hover:shadow-[0_0_24px_rgba(232,220,202,0.38)]'
                            : 'border-[#CFC5B3] bg-[#EEE6D7] shadow-[0_8px_16px_rgba(23,23,20,0.08)] group-hover:border-[#171714] group-hover:bg-[#E5DAC5] group-hover:shadow-[0_0_24px_rgba(184,166,134,0.5)]'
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
                            ? 'text-[#E8DCCA] group-hover:text-[#FFFFFF]'
                            : 'text-[#171714] group-hover:text-[#000000]'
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
        {/* PROJECTS SECTION — ALIGNED COLOR + MOUSE-HOVER GLOW                   */}
        {/* ===================================================================== */}
        <section
          id="projects"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#4A473F]/45' : 'border-[#CFC5B3]'
          }`}
        >
          <div
            className={`flex items-center gap-2 mb-3 ${
              darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
            }`}
          >
            <Code2 size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">Portfolio</span>
          </div>
          <h3
            className={`text-2xl font-bold sm:text-3xl mb-8 ${
              darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
            }`}
          >
            Featured Projects
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.projects.map((project) => (
              <div
                key={project.title}
                className={`${cardSurface} group flex flex-col justify-between rounded-[26px] border p-6 transition-all duration-300 hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4
                      className={`text-lg font-bold transition ${
                        darkMode
                          ? 'text-[#F7F3EA] group-hover:text-[#FFFFFF]'
                          : 'text-[#171714] group-hover:text-[#000000]'
                      }`}
                    >
                      {project.title}
                    </h4>
                    <div
                      className={`flex items-center gap-2 ${
                        darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                      }`}
                    >
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`rounded-full p-1.5 transition ${
                          darkMode
                            ? 'hover:bg-[#E8DCCA]/20 hover:text-[#F7F3EA]'
                            : 'hover:bg-[#E8DCCA] hover:text-[#171714]'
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
                            ? 'hover:bg-[#E8DCCA]/20 hover:text-[#F7F3EA]'
                            : 'hover:bg-[#E8DCCA] hover:text-[#171714]'
                        }`}
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      darkMode ? 'text-[#E8DCCA]/85' : 'text-[#3B3932]'
                    }`}
                  >
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-3 py-1 rounded-full border ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#24231F] text-[#E8DCCA]'
                          : 'border-[#CFC5B3] bg-[#EEE6D7] text-[#171714]'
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
        {/* CONTACT SECTION — ALIGNED COLOR + MOUSE-HOVER GLOW                    */}
        {/* ===================================================================== */}
        <section
          id="contact"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-[#4A473F]/45' : 'border-[#CFC5B3]'
          }`}
        >
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div
              className={`${cardSurface} order-1 rounded-[32px] border p-6 text-center transition-all duration-500 sm:p-8 md:p-10 lg:order-2`}
            >
              <h3
                className={`text-2xl font-bold sm:text-3xl ${
                  darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                }`}
              >
                Let’s connect and build together
              </h3>
              <p
                className={`mx-auto mt-4 max-w-xl ${
                  darkMode ? 'text-[#E8DCCA]/85' : 'text-[#3B3932]'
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
                    <span className={`text-xs font-medium ${darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'}`}>
                      Your name
                    </span>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className={`w-full min-w-0 rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#11110F] text-[#F7F3EA] placeholder:text-[#8C7E6A] focus:border-[#E8DCCA] focus:ring-[#E8DCCA]/25'
                          : 'border-[#CFC5B3] bg-[#F3EEE3] text-[#171714] placeholder:text-[#8C7E6A] focus:border-[#171714] focus:ring-[#171714]/15'
                      }`}
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-1.5">
                    <span className={`text-xs font-medium ${darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'}`}>
                      Your email
                    </span>
                    <input
                      name="senderEmail"
                      type="email"
                      autoComplete="email"
                      required
                      className={`w-full min-w-0 rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#11110F] text-[#F7F3EA] placeholder:text-[#8C7E6A] focus:border-[#E8DCCA] focus:ring-[#E8DCCA]/25'
                          : 'border-[#CFC5B3] bg-[#F3EEE3] text-[#171714] placeholder:text-[#8C7E6A] focus:border-[#171714] focus:ring-[#171714]/15'
                      }`}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="grid gap-1.5">
                  <span className={`text-xs font-medium ${darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'}`}>
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    className={`w-full min-w-0 resize-y rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                      darkMode
                        ? 'border-[#4A473F] bg-[#11110F] text-[#F7F3EA] placeholder:text-[#8C7E6A] focus:border-[#E8DCCA] focus:ring-[#E8DCCA]/25'
                        : 'border-[#CFC5B3] bg-[#F3EEE3] text-[#171714] placeholder:text-[#8C7E6A] focus:border-[#171714] focus:ring-[#171714]/15'
                    }`}
                    placeholder="Write your message..."
                  />
                </label>
                <div className="flex flex-col items-center gap-3">
                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 ${
                      darkMode
                        ? 'bg-[#F7F3EA] text-[#171714] shadow-black/50 hover:bg-white hover:shadow-[0_0_28px_rgba(247,243,234,0.4)]'
                        : 'bg-[#171714] text-[#F7F3EA] shadow-black/20 hover:bg-[#2B2923] hover:shadow-[0_0_28px_rgba(23,23,20,0.3)]'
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
                        ? 'text-emerald-500'
                        : contactStatus.startsWith('error:')
                        ? 'text-rose-400'
                        : darkMode
                        ? 'text-[#B5AA96]'
                        : 'text-[#514D43]'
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
                    darkMode ? 'text-[#C8BCA6]' : 'text-[#514D43]'
                  }`}
                >
                  Get in touch
                </p>
                <h4 className={`mt-1 text-lg font-semibold ${darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'}`}>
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
                    className={`${cardSurface} group/contact flex items-center gap-4 rounded-[22px] border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 ${
                      darkMode ? 'text-[#F7F3EA]' : 'text-[#171714]'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        darkMode
                          ? 'border-[#4A473F] bg-[#24231F] text-[#E8DCCA] group-hover/contact:border-[#F7F3EA] group-hover/contact:text-[#FFFFFF]'
                          : 'border-[#CFC5B3] bg-[#EEE6D7] text-[#171714] group-hover/contact:border-[#171714]'
                      }`}
                    >
                      <ContactIcon size={19} />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          darkMode ? 'text-[#B5AA96]' : 'text-[#514D43]'
                        }`}
                      >
                        {contact.label}
                      </span>
                      <span className="mt-1 block truncate text-xs font-medium">{contact.value}</span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      className={`ml-auto shrink-0 transition-transform duration-300 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5 ${
                        darkMode ? 'text-[#E8DCCA]' : 'text-[#171714]'
                      }`}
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
            ? 'border-[#4A473F]/45 text-[#B5AA96]'
            : 'border-[#CFC5B3] text-[#514D43]'
        }`}
      >
        <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Built with React, Vite & Tailwind CSS.</p>
      </footer>

      {/* ===================================================================== */}
      {/* FULL-SCREEN PHOTO ARCHIVE VIEWER (ALIGNED WARM OBSIDIAN PALETTE)      */}
      {/* ===================================================================== */}
      {lightboxState.isOpen && activeLightboxPhoto && (
        <div
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen photo archive viewer"
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0B0B0A]/98 p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#4A473F] bg-[#171715] px-3.5 py-1 text-xs font-bold text-[#E8DCCA] tabular-nums">
                {lightboxState.currentIndex + 1} / {lightboxState.photos.length}
              </span>
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider text-[#E8DCCA]">
                {lightboxState.title}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close full-screen image"
              title="Close Viewer"
              className="inline-flex items-center gap-2 rounded-full border border-[#4A473F] bg-[#171715] px-3.5 py-2 text-xs font-bold text-[#F7F3EA] shadow-lg transition hover:border-[#F7F3EA] hover:bg-[#E8DCCA] hover:text-[#171714]"
            >
              <span className="hidden sm:inline">Close</span>
              <X size={18} />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-auto flex w-full max-w-6xl items-center justify-center gap-3 sm:gap-6"
          >
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous photo"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#4A473F] bg-[#171715] text-[#F7F3EA] transition hover:border-[#F7F3EA] hover:bg-[#E8DCCA] hover:text-[#171714]"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="relative flex max-h-[76vh] w-full flex-col items-center overflow-hidden rounded-3xl border border-[#4A473F] bg-[#171715] shadow-2xl">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title || activeLightboxPhoto.caption || 'Cebu photo'}
                className="max-h-[65vh] w-full object-contain bg-[#0B0B0A]"
              />

              {(activeLightboxPhoto.title ||
                activeLightboxPhoto.location ||
                activeLightboxPhoto.caption) && (
                <div className="w-full border-t border-[#4A473F] bg-[#171715] px-5 py-3.5 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {activeLightboxPhoto.title && (
                      <h4 className="text-sm sm:text-base font-bold text-[#F7F3EA]">
                        {activeLightboxPhoto.title}
                      </h4>
                    )}
                    {activeLightboxPhoto.location && (
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C8BCA6]">
                        <MapPin size={13} />
                        <span>{activeLightboxPhoto.location}</span>
                      </div>
                    )}
                  </div>
                  {activeLightboxPhoto.caption && (
                    <p className="mt-1 text-xs sm:text-sm text-[#E8DCCA]/90">
                      {activeLightboxPhoto.caption}
                    </p>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next photo"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#4A473F] bg-[#171715] text-[#F7F3EA] transition hover:border-[#F7F3EA] hover:bg-[#E8DCCA] hover:text-[#171714]"
            >
              <ChevronRight size={22} />
            </button>
          </div>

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
                      ? 'scale-105 border-[#F7F3EA] shadow-[0_0_16px_rgba(232,220,202,0.55)]'
                      : 'border-[#4A473F] opacity-55 hover:opacity-100'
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