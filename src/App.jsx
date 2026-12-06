import React, { useState, useEffect, useCallback } from 'react';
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
  Sun,
  Moon,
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
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="4"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="white"
      />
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
      // Place your photos in public/cebu/ (cebu-1.jpg, cebu-2.jpg, etc.).
      // Leave location & caption empty until you tell me what each photo is!
      photos: [
        { src: '/cebu/cebu-1.jpg', location: '', caption: '' },
        { src: '/cebu/cebu-2.jpg', location: '', caption: '' },
        { src: '/cebu/cebu-3.jpg', location: '', caption: '' },
        { src: '/cebu/cebu-4.jpg', location: '', caption: '' },
        { src: '/cebu/cebu-5.jpg', location: '', caption: '' },
        { src: '/cebu/cebu-6.jpg', location: '', caption: '' },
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
  const [hoveredNav, setHoveredNav] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Luxury Card Flip State
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // IG Lightbox Gallery State
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    photos: [],
    currentIndex: 0,
    title: '',
  });
  const [failedImages, setFailedImages] = useState({});
  const [contactStatus, setContactStatus] = useState('idle');

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 72;
      setIsScrolled((current) => (current === scrolled ? current : scrolled));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Luxury Preloader States
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [surgeFlash, setSurgeFlash] = useState(false);
  const [isSplittingCurtain, setIsSplittingCurtain] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Staggered bottom-up floating entrance & fast typewriter state
  const [heroVisible, setHeroVisible] = useState(false);
  const [typedTagline, setTypedTagline] = useState('');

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

  // Keyboard support for Lightbox (Escape, Left Arrow, Right Arrow)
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

  // Fast 1-by-1 Typewriter Effect once Hero becomes visible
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

  // Hold the loader for three seconds, including its curtain reveal.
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
      const progress = Math.min(
        Math.floor((elapsed / progressDuration) * 100),
        100
      );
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
    if (loadingProgress < 30) return 'INITIALIZING COSMIC CORE';
    if (loadingProgress < 65) return 'SYNCHRONIZING INTERFACE';
    if (loadingProgress < 95) return 'IGNITING ELECTRIC FIELD';
    return 'EXPERIENCE READY';
  };

  // Dark Mode: Twinkling Galaxy Stars Coordinates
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

  // Only 2 Shooting Stars (Left & Right) Alternating 1 by 1 Every 10 Seconds (20s full cycle)
  const shootingStars = [
    { top: '12%', left: '6%', angle: '28deg', width: '175px', duration: '20s', delay: '0s' },
    { top: '16%', left: '94%', angle: '152deg', width: '185px', duration: '20s', delay: '10s' },
  ];

  // Multi-Angle Thunder & Lightning Strikes
  const lightningStrikes = [
    {
      id: 'bolt-top-left',
      position: 'top-0 left-[6%]',
      rotate: '-28deg',
      scale: 'scale-100',
      duration: '7.5s',
      delay: '0.5s',
      path: 'M65 0 L42 68 L74 74 L35 162 L62 168 L18 265',
      branch: 'M56 71 L88 118 L76 145',
    },
    {
      id: 'bolt-top-right',
      position: 'top-4 right-[8%]',
      rotate: '38deg',
      scale: 'scale-110',
      duration: '9.2s',
      delay: '3.1s',
      path: 'M55 0 L78 62 L46 72 L86 154 L54 164 L96 255',
      branch: 'M63 67 L28 114 L38 142',
    },
    {
      id: 'bolt-mid-left',
      position: 'top-[42%] left-[2%]',
      rotate: '-56deg',
      scale: 'scale-95',
      duration: '11s',
      delay: '5.4s',
      path: 'M50 0 L28 58 L60 66 L22 146 L50 154 L12 240',
      branch: 'M44 62 L76 105 L66 130',
    },
    {
      id: 'bolt-bottom-right',
      position: 'bottom-[8%] right-[12%]',
      rotate: '24deg',
      scale: 'scale-105',
      duration: '8.4s',
      delay: '1.8s',
      path: 'M60 0 L38 64 L70 72 L30 158 L58 166 L20 260',
      branch: 'M52 68 L84 112 L72 138',
    },
  ];

  // Smooth custom animated scroll when clicking navbar links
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
    {
      name: 'Facebook',
      href: PORTFOLIO_DATA.facebook,
      icon: FacebookIcon,
    },
    {
      name: 'Instagram',
      href: PORTFOLIO_DATA.instagram,
      icon: InstagramIcon,
    },
    {
      name: 'TikTok',
      href: PORTFOLIO_DATA.tiktok,
      icon: TiktokIcon,
    },
  ];

  const cardDossierItems = [
    {
      icon: Calendar,
      label: 'Birthdate',
      value: PORTFOLIO_DATA.personalInfo.birthdate,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PORTFOLIO_DATA.personalInfo.location,
    },
    {
      icon: GraduationCap,
      label: 'Academic',
      value: PORTFOLIO_DATA.personalInfo.education,
    },
    {
      icon: Sparkles,
      label: 'Core Focus',
      value: PORTFOLIO_DATA.personalInfo.focus,
    },
    {
      icon: Globe,
      label: 'Languages',
      value: PORTFOLIO_DATA.personalInfo.languages,
    },
  ];

  // Ordered profile details
  const aboutProfileDetails = [
    {
      icon: MapPin,
      text: 'Philippines',
    },
    {
      icon: Cake,
      text: '21 Years Old',
    },
    {
      icon: GraduationCap,
      text: 'Holy Cross of Davao College',
    },
  ];

  // Social Profile Links stacked vertically below My Story & Journey
  const aboutSocialLinks = [
    {
      label: 'Facebook Profile',
      href: PORTFOLIO_DATA.facebook,
      icon: FacebookIcon,
    },
    {
      label: 'Instagram Profile',
      href: PORTFOLIO_DATA.instagram,
      icon: InstagramIcon,
    },
    {
      label: 'GitHub Profile',
      href: PORTFOLIO_DATA.github,
      icon: GithubIcon,
    },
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
          ? 'bg-[#050A18] text-[#F8FAFC] selection:bg-[#38BDF8]/30 selection:text-white'
          : 'bg-gradient-to-b from-[#CBE3FF] via-[#E6F1FF] to-[#F8FBFF] text-[#0B192C] selection:bg-[#1D4ED8]/20 selection:text-[#0B192C]'
      }`}
    >
      {/* ===================================================================== */}
      {/* Centered portfolio intro loader */}
      {/* ===================================================================== */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden">
          <div
            className={`loader-curtain absolute inset-x-0 top-0 h-1/2 bg-[#040814] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isSplittingCurtain ? '-translate-y-full' : 'translate-y-0'
            }`}
          />
          <div
            className={`loader-curtain absolute inset-x-0 bottom-0 h-1/2 bg-[#040814] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isSplittingCurtain ? 'translate-y-full' : 'translate-y-0'
            }`}
          />
          <div
            className={`loader-design-fade-in absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent transition-all duration-500 ${
              isSplittingCurtain
                ? 'opacity-0 scale-x-150'
                : surgeFlash
                ? 'opacity-100 scale-x-100 shadow-[0_0_25px_4px_rgba(125,211,252,0.95)]'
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
                  'radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(37,99,235,0.16) 38%, transparent 72%)',
              }}
            />

            <div
              className={`pointer-events-none absolute inset-0 bg-radial from-sky-300/25 via-blue-600/10 to-transparent transition-opacity duration-300 ${
                surgeFlash ? 'opacity-100' : 'opacity-0'
              }`}
            />

            <div className="loader-stagger-in loader-stagger-first relative flex h-44 w-44 items-center justify-center">
              <div className="animate-loader-pulse-ring absolute inset-0 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/5 blur-sm" />
              <div className="animate-loader-orbit absolute inset-1 rounded-full border border-dashed border-sky-300/45" />
              <div className="animate-loader-orbit-reverse absolute inset-4 rounded-full border-2 border-transparent border-t-white border-r-[#38BDF8] shadow-[0_0_24px_rgba(56,189,248,0.45)]">
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_3px_#38BDF8]" />
              </div>
              <div className="animate-loader-orbit absolute inset-8 rounded-full border border-white/15 border-b-[#7DD3FC]" />

              <div
                className={`relative flex h-24 w-24 flex-col items-center justify-center rounded-full border transition-all duration-300 backdrop-blur-2xl ${
                  surgeFlash
                    ? 'scale-110 border-white bg-[#132B5E] shadow-[0_0_60px_rgba(125,211,252,0.95)]'
                    : 'border-[#38BDF8]/40 bg-[#081229]/90 shadow-[0_0_40px_rgba(37,99,235,0.6)]'
                }`}
              >
                <span className="animate-loader-shimmer bg-gradient-to-r from-white via-[#7DD3FC] to-white bg-clip-text text-3xl font-extrabold tracking-[0.18em] text-transparent pl-1">
                  {PORTFOLIO_DATA.brandName}
                </span>
                <div className="mt-1 flex items-center gap-1">
                  <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
                  <Zap
                    size={11}
                    className={`text-[#7DD3FC] ${surgeFlash ? 'scale-125 text-white' : 'animate-pulse'}`}
                  />
                  <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
                </div>
              </div>
            </div>

            <div className="loader-stagger-in loader-stagger-middle mt-8 text-center">
              <h2 className="animate-loader-shimmer bg-gradient-to-r from-slate-300 via-white to-slate-300 bg-clip-text text-sm sm:text-base font-bold uppercase tracking-[0.35em] text-transparent">
                {PORTFOLIO_DATA.name}
              </h2>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.22em] text-sky-300/75 uppercase">
                Welcome to my portfolio
              </p>
            </div>

            <div className="loader-stagger-in loader-stagger-last mt-8 w-64 sm:w-72">
              <div className="mb-2 flex items-end justify-between">
                <span className="text-[10px] font-semibold tracking-[0.22em] text-slate-400">
                  {getLoaderStatusText()}
                </span>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold tracking-tight text-white tabular-nums">
                    {String(loadingProgress).padStart(2, '0')}
                  </span>
                  <span className="ml-0.5 text-xs font-semibold text-[#38BDF8]">%</span>
                </div>
              </div>

              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${loadingProgress}%` }}
                  className="relative h-full rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#38BDF8] to-white shadow-[0_0_16px_rgba(125,211,252,0.95)] transition-all duration-150 ease-out"
                >
                  <span
                    aria-hidden="true"
                    className="loader-progress-shimmer absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Live Background (Navy Blue Cosmic Storm Edition) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {darkMode ? (
          <>
            {/* Swirling Deep Navy & Electric Blue Nebula */}
            <div
              className="animate-galaxy-spin absolute -top-1/4 -left-1/4 h-[150vmax] w-[150vmax] rounded-full opacity-95 blur-3xl"
              style={{
                background: `conic-gradient(from 45deg at 50% 50%,
                  rgba(5, 10, 24, 0.96) 0deg,
                  rgba(29, 78, 216, 0.34) 65deg,
                  rgba(186, 230, 253, 0.22) 120deg,
                  rgba(11, 25, 44, 0.78) 185deg,
                  rgba(56, 189, 248, 0.3) 250deg,
                  rgba(30, 58, 138, 0.45) 310deg,
                  rgba(5, 10, 24, 0.96) 360deg)`,
              }}
            />

            {/* Secondary Electric Blue & White Core */}
            <div
              className="animate-galaxy-reverse absolute top-1/4 right-[-15%] h-[42rem] w-[42rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(186,230,253,0.22) 0%, rgba(37,99,235,0.34) 45%, transparent 72%)',
              }}
            />

            {/* Bottom-Left Deep Midnight Navy Nebula */}
            <div
              className="absolute bottom-[-15%] left-[-10%] h-[36rem] w-[36rem] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(30,58,138,0.34) 50%, transparent 75%)',
              }}
            />

            {/* Twinkling Stars */}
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
                  idx % 2 === 0
                    ? 'bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.9)]'
                    : 'bg-sky-200 shadow-[0_0_9px_2px_rgba(56,189,248,0.85)]'
                }`}
              />
            ))}
          </>
        ) : (
          <div
            className="absolute -top-24 right-[10%] h-[28rem] w-[28rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(186,230,253,0.45) 55%, transparent 75%)',
            }}
          />
        )}

        {/* Jagged Electric Lightning Bolts */}
        {lightningStrikes.map((bolt) => (
          <div
            key={bolt.id}
            style={{ transform: `rotate(${bolt.rotate})` }}
            className={`absolute ${bolt.position} ${bolt.scale} origin-top`}
          >
            <div
              style={{
                animationDuration: bolt.duration,
                animationDelay: bolt.delay,
              }}
              className={`animate-lightning-glow absolute -inset-16 rounded-full blur-3xl ${
                darkMode
                  ? 'bg-gradient-to-b from-white/50 via-[#38BDF8]/45 to-[#1D4ED8]/35'
                  : 'bg-gradient-to-b from-white/80 via-[#3B82F6]/45 to-[#1D4ED8]/25'
              }`}
            />

            <svg
              width="120"
              height="270"
              viewBox="0 0 120 270"
              fill="none"
              style={{
                animationDuration: bolt.duration,
                animationDelay: bolt.delay,
              }}
              className="animate-lightning-bolt overflow-visible"
            >
              <path
                d={bolt.path}
                stroke={darkMode ? '#2563EB' : '#1D4ED8'}
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-75 blur-[4px]"
              />
              <path
                d={bolt.path}
                stroke={darkMode ? '#7DD3FC' : '#3B82F6'}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-95 blur-[1px]"
              />
              <path
                d={bolt.path}
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={bolt.branch}
                stroke={darkMode ? '#BAE6FD' : '#2563EB'}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-90"
              />
            </svg>
          </div>
        ))}

        {/* Electric Sky Shooting Stars */}
        {shootingStars.map((star, idx) => (
          <div
            key={idx}
            style={{
              top: star.top,
              left: star.left,
              transform: `rotate(${star.angle})`,
            }}
            className="absolute origin-left"
          >
            <div
              style={{
                width: star.width,
                animationDuration: star.duration,
                animationDelay: star.delay,
              }}
              className={`animate-shooting-star relative h-[2px] rounded-full opacity-0 ${
                darkMode
                  ? 'bg-gradient-to-r from-transparent via-[#38BDF8] to-white shadow-[0_0_14px_rgba(125,211,252,0.95)]'
                  : 'bg-gradient-to-r from-transparent via-[#2563EB]/75 to-white shadow-[0_0_10px_rgba(37,99,235,0.5)]'
              }`}
            >
              <span
                className={`absolute right-0 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full ${
                  darkMode
                    ? 'bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.95),0_0_22px_6px_rgba(56,189,248,0.85)]'
                    : 'bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.95),0_0_14px_4px_rgba(37,99,235,0.65)]'
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Apple Dynamic Island Navbar */}
      <header
        className={`portfolio-navbar-header fixed inset-x-0 z-50 flex justify-center px-4 transition-[top] duration-400 ease-out ${
          isScrolled ? 'top-0' : 'top-5'
        }`}
      >
        <div
          className={`portfolio-navbar-shell relative flex items-center gap-1 border backdrop-blur-md transition-[border-radius,background-color,border-color,box-shadow] duration-400 ease-out ${
            isScrolled
              ? 'w-full max-w-5xl justify-between rounded-2xl px-4 py-2'
              : 'w-fit rounded-full px-3 py-2 hover:px-4'
          } ${
            darkMode
              ? isScrolled
                ? 'border-white/10 bg-[#071024]/95 shadow-[0_8px_24px_rgba(2,6,23,0.4)]'
                : 'border-[#38BDF8]/30 bg-[#071024]/90 shadow-[0_12px_35px_rgba(2,6,23,0.75)] hover:border-[#7DD3FC]/55'
              : isScrolled
                ? 'border-[#1E3A8A]/15 bg-[#0B192C]/95 shadow-[0_8px_24px_rgba(11,25,44,0.18)]'
                : 'border-[#1E3A8A]/25 bg-[#0B192C]/92 shadow-[0_12px_35px_rgba(11,25,44,0.28)] hover:border-[#3B82F6]/50'
          }`}
        >
          <nav className="hidden md:flex items-center gap-1">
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
                    isScrolled
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : isHovered
                        ? 'bg-gradient-to-r from-[#2563EB]/45 via-[#38BDF8]/40 to-[#2563EB]/45 text-white shadow-[0_0_22px_rgba(125,211,252,0.7)] ring-1 ring-white/50'
                        : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white transition-all duration-300 hover:bg-[#38BDF8]/25 hover:shadow-[0_0_18px_rgba(125,211,252,0.55)] md:hidden"
            aria-label="Toggle Menu"
          >
            <span>Menu</span>
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <span className="h-4 w-px bg-white/15" />

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex items-center justify-center rounded-full p-2 text-slate-200 transition-all duration-300 hover:bg-[#38BDF8]/25 hover:shadow-[0_0_18px_rgba(125,211,252,0.6)] hover:text-white active:scale-90"
          >
            {darkMode ? (
              <Sun size={15} className="text-sky-300 transition-transform duration-300 rotate-0" />
            ) : (
              <Moon size={15} className="text-white transition-transform duration-300" />
            )}
          </button>

          {mobileMenuOpen && (
            <nav className="absolute top-14 left-1/2 -translate-x-1/2 w-56 rounded-3xl border border-[#38BDF8]/30 bg-[#071024]/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => setHoveredNav(link.name)}
                    onMouseLeave={() => setHoveredNav(null)}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="rounded-2xl px-4 py-2.5 text-center text-sm font-medium text-slate-200 transition-all duration-300 hover:bg-gradient-to-r hover:from-[#2563EB]/40 hover:via-[#38BDF8]/40 hover:to-[#2563EB]/40 hover:shadow-[0_0_20px_rgba(125,211,252,0.6)] hover:text-white"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>
      <div className="h-12" aria-hidden="true" />

      <main className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Hero Section: Text on Left + Luxury 3D Flippable Identity Card on Right */}
        <section className="py-16 md:py-24">
          <div className="flex flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:items-center">
            {/* Left Side: Greeting, Two-Line Impact Headline, Fast Typewriter & Socials */}
            <div className="flex-1 text-center lg:text-left">
              <p
                className={`text-base sm:text-lg font-medium tracking-normal transition-all duration-700 ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${darkMode ? 'text-sky-200' : 'text-[#1E3A8A]'}`}
              >
                Hi, I’m{' '}
                <span
                  className={`font-semibold ${
                    darkMode ? 'text-white' : 'text-[#0B192C]'
                  }`}
                >
                  {PORTFOLIO_DATA.name}
                </span>
              </p>

              <h1
                style={{ fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" }}
                className={`mt-2.5 flex items-start justify-center lg:justify-start gap-2.5 text-2xl sm:text-4xl font-normal tracking-wide uppercase leading-tight transition-all duration-700 delay-150 ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${darkMode ? 'text-white' : 'text-[#0B192C]'}`}
              >
                <GraduationCap
                  size={30}
                  className={`mt-1 shrink-0 ${darkMode ? 'text-[#38BDF8]' : 'text-[#2563EB]'}`}
                />
                <span
                  className={`bg-clip-text text-transparent ${
                    darkMode
                      ? 'bg-gradient-to-r from-white via-[#BAE6FD] to-[#38BDF8]'
                      : 'bg-gradient-to-r from-[#0B192C] via-[#1D4ED8] to-[#0284C7]'
                  }`}
                >
                  3rd Year BSIT Student in
                  <br />
                  Holy Cross of Davao College
                </span>
              </h1>

              <div
                className={`mt-5 min-h-[3.5rem] max-w-lg mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed transition-all duration-700 delay-300 ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${darkMode ? 'text-slate-300' : 'text-[#1E293B]'}`}
              >
                <span>{typedTagline}</span>
                <span
                  aria-hidden="true"
                  className={`ml-0.5 inline-block h-4 w-[2px] align-middle animate-pulse ${
                    darkMode ? 'bg-[#38BDF8]' : 'bg-[#2563EB]'
                  }`}
                />
              </div>

              <div
                className={`mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4 transition-all duration-700 delay-[450ms] ease-out ${
                  heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                <a
                  href="#projects"
                  onClick={(e) => handleSmoothScroll(e, '#projects')}
                  className={`thunder-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5 ${
                    darkMode
                      ? 'bg-white text-[#050A18] shadow-sky-500/20 hover:bg-sky-100'
                      : 'bg-[#0B192C] text-white shadow-[#0B192C]/25 hover:bg-[#172C4D]'
                  }`}
                >
                  View My Work <ArrowUpRight size={18} />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, '#contact')}
                  className={`thunder-hover inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold backdrop-blur-md transition hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-[#38BDF8]/35 bg-[#0C1832]/85 text-white hover:bg-[#132447]'
                      : 'border-[#1E3A8A]/25 bg-white/85 text-[#0B192C] hover:bg-white'
                  }`}
                >
                  Get In Touch
                </a>
              </div>

              <div
                className={`mt-6 flex items-center justify-center lg:justify-start gap-4 transition-all duration-700 delay-[550ms] ease-out ${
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
                      className={`thunder-hover flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-110 ${
                        darkMode
                          ? 'border-[#38BDF8]/30 bg-[#0C1832]/85 text-sky-200 hover:bg-[#132447] hover:text-white'
                          : 'border-[#1E3A8A]/20 bg-white/85 text-[#0B192C] hover:bg-white hover:text-[#1D4ED8]'
                      }`}
                    >
                      <IconComponent size={23} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Luxury 3D Flippable Identity Card + Floating IG Music Note */}
            <div
              className={`relative shrink-0 pt-6 transition-all duration-700 delay-200 ease-out ${
                heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div className="absolute -top-5 -left-4 z-30 flex flex-col items-start pointer-events-none">
                <div
                  className={`pointer-events-auto relative origin-left flex items-center gap-2.5 rounded-2xl border px-3.5 py-2 shadow-lg backdrop-blur-xl transition-transform duration-300 ease-out hover:scale-105 ${
                    darkMode
                      ? 'border-[#38BDF8]/35 bg-[#0C1832]/95 text-white shadow-black/60'
                      : 'border-[#1E3A8A]/20 bg-white/95 text-[#0B192C] shadow-[#0B192C]/15'
                  }`}
                >
                  <div className="flex h-3.5 items-end gap-[2px] shrink-0">
                    <span className="animate-ig-bar-1 h-full w-[2.5px] origin-bottom rounded-full bg-gradient-to-t from-[#1D4ED8] to-[#38BDF8]" />
                    <span className="animate-ig-bar-2 h-full w-[2.5px] origin-bottom rounded-full bg-gradient-to-t from-[#2563EB] to-[#7DD3FC]" />
                    <span className="animate-ig-bar-3 h-full w-[2.5px] origin-bottom rounded-full bg-gradient-to-t from-[#38BDF8] to-white" />
                  </div>

                  <div className="flex flex-col leading-tight">
                    <span className="text-[11px] font-bold tracking-tight">
                      {PORTFOLIO_DATA.igMusic.title}
                    </span>
                    <span
                      className={`text-[9px] font-medium ${
                        darkMode ? 'text-sky-300' : 'text-[#1E3A8A]'
                      }`}
                    >
                      {PORTFOLIO_DATA.igMusic.artist}
                    </span>
                  </div>
                </div>

                <div
                  className={`ml-6 -mt-1 h-2.5 w-2.5 rounded-full border ${
                    darkMode
                      ? 'border-[#38BDF8]/35 bg-[#0C1832]'
                      : 'border-[#1E3A8A]/20 bg-white'
                  }`}
                />
                <div
                  className={`ml-8 mt-0.5 h-1.5 w-1.5 rounded-full border ${
                    darkMode
                      ? 'border-[#38BDF8]/35 bg-[#0C1832]'
                      : 'border-[#1E3A8A]/20 bg-white'
                  }`}
                />
              </div>

              {/* 3D Perspective Container */}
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
                className={`perspective-1000 group relative h-[360px] w-[275px] cursor-pointer select-none sm:h-[395px] sm:w-[300px] ${
                  heroVisible ? 'animate-profile-card-arrival' : 'opacity-0'
                }`}
              >
                <div
                  className={`pointer-events-none absolute -inset-2 rounded-[32px] opacity-65 blur-xl transition-all duration-500 group-hover:opacity-100 ${
                    darkMode
                      ? 'bg-gradient-to-tr from-[#1D4ED8]/45 via-[#38BDF8]/35 to-white/25'
                      : 'bg-gradient-to-tr from-[#1D4ED8]/30 via-[#38BDF8]/35 to-white/60'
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
                        ? 'bg-gradient-to-br from-white/70 via-[#38BDF8]/65 to-[#1E3A8A]/80 shadow-[0_25px_55px_rgba(2,6,23,0.85)]'
                        : 'bg-gradient-to-br from-[#0B192C] via-[#2563EB] to-[#38BDF8] shadow-[0_25px_55px_rgba(11,25,44,0.22)]'
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#071024]">
                      <img
                        src={PORTFOLIO_DATA.profileImage}
                        alt={PORTFOLIO_DATA.name}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 opacity-60" />

                      <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 rounded-full border border-white/25 bg-[#050A18]/75 px-3 py-1 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white">
                          {PORTFOLIO_DATA.brandName}
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040814] via-[#040814]/85 to-transparent p-4 pt-12">
                        <div className="flex items-end justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-300">
                              Developer ID
                            </p>
                            <h3 className="mt-0.5 text-base font-bold tracking-tight text-white">
                              {PORTFOLIO_DATA.name}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#0B192C]/90 px-2.5 py-1 text-[10px] font-semibold text-sky-200 shadow-md backdrop-blur-md transition-colors group-hover:border-white group-hover:text-white">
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
                        ? 'bg-gradient-to-br from-white/75 via-[#38BDF8]/70 to-[#1D4ED8]/85 shadow-[0_25px_55px_rgba(2,6,23,0.9)]'
                        : 'bg-gradient-to-br from-[#0B192C] via-[#1D4ED8] to-[#38BDF8] shadow-[0_25px_55px_rgba(11,25,44,0.25)]'
                    }`}
                  >
                    <div
                      className={`relative flex h-full w-full flex-col justify-between rounded-[26px] p-5 backdrop-blur-2xl ${
                        darkMode
                          ? 'bg-gradient-to-b from-[#0B1730] via-[#071024] to-[#040814] text-white'
                          : 'bg-gradient-to-b from-[#0B192C] via-[#0F2342] to-[#081224] text-white'
                      }`}
                    >
                      <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#38BDF8]/20 blur-2xl" />

                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div>
                          <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#38BDF8]">
                            Personal Dossier
                          </span>
                          <h3 className="text-sm font-extrabold tracking-wide text-white">
                            {PORTFOLIO_DATA.name}
                          </h3>
                        </div>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#112244] text-xs font-extrabold tracking-wider text-sky-300">
                          {PORTFOLIO_DATA.brandName}
                        </div>
                      </div>

                      <div className="my-auto space-y-2.5 py-2">
                        {cardDossierItems.map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <div
                              key={item.label}
                              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 transition-colors hover:border-[#38BDF8]/40 hover:bg-white/[0.07]"
                            >
                              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/15 text-[#38BDF8]">
                                <ItemIcon size={14} />
                              </div>
                              <div className="min-w-0 flex-1 text-left">
                                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                                  {item.label}
                                </p>
                                <p className="truncate text-xs font-semibold text-slate-100">
                                  {item.value}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
                          <CheckCircle2 size={12} />
                          <span>{PORTFOLIO_DATA.personalInfo.status}</span>
                        </div>

                        <div className="flex items-center gap-1 text-[10px] font-semibold text-sky-300 hover:text-white">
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
        {/* ABOUT ME SECTION: EQUAL-WIDTH TOP-ALIGNED GLASS CARDS                 */}
        {/* ===================================================================== */}
        <section
          id="about"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-slate-800/80' : 'border-blue-300/60'
          }`}
        >
          <div className="mb-12 flex flex-col items-center text-center">
            <div
              className={`mb-2 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 backdrop-blur-md ${
                darkMode
                  ? 'border-[#38BDF8]/30 bg-[#0B162C]/70 text-[#38BDF8]'
                  : 'border-[#1E3A8A]/20 bg-white/75 text-[#1D4ED8]'
              }`}
            >
              <UserRound size={16} />
              <span className="text-xs font-bold uppercase tracking-[0.22em]">About Me</span>
            </div>
            <h3
              className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${
                darkMode ? 'text-white' : 'text-[#0B192C]'
              }`}
            >
              Who Am I
            </h3>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-7 lg:grid-cols-2">
            {/* LEFT GLASS CARD */}
            <div
              className={`thunder-hover relative flex flex-col items-center justify-between overflow-hidden rounded-[32px] border p-7 sm:p-8 text-center backdrop-blur-2xl transition-all duration-500 ${
                darkMode
                  ? 'border-[#38BDF8]/25 bg-[#081226]/50 shadow-[0_24px_60px_rgba(2,6,23,0.6)]'
                  : 'border-[#1E3A8A]/15 bg-white/55 shadow-[0_24px_60px_rgba(11,25,44,0.08)]'
              }`}
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                  darkMode ? 'via-sky-300/50' : 'via-white'
                }`}
              />

              <div className="w-full">
                <div className="relative mx-auto inline-flex flex-col items-center pt-6">
                  <div className="absolute -top-4 -left-8 sm:-left-12 z-20 flex flex-col items-start">
                    <div
                      className={`relative flex items-center gap-2 rounded-2xl border px-3 py-1.5 shadow-lg backdrop-blur-xl transition-transform duration-300 hover:scale-105 ${
                        darkMode
                          ? 'border-[#38BDF8]/35 bg-[#0C1832]/90 text-white shadow-black/50'
                          : 'border-[#1E3A8A]/20 bg-white/95 text-[#0B192C] shadow-[#0B192C]/10'
                      }`}
                    >
                      <div className="flex h-3 items-end gap-[2px] shrink-0">
                        <span className="animate-ig-bar-1 h-full w-[2px] origin-bottom rounded-full bg-gradient-to-t from-[#1D4ED8] to-[#38BDF8]" />
                        <span className="animate-ig-bar-2 h-full w-[2px] origin-bottom rounded-full bg-gradient-to-t from-[#2563EB] to-[#7DD3FC]" />
                        <span className="animate-ig-bar-3 h-full w-[2px] origin-bottom rounded-full bg-gradient-to-t from-[#38BDF8] to-white" />
                      </div>
                      <div className="flex flex-col text-left leading-tight">
                        <span className="text-[10px] font-bold tracking-tight">
                          {PORTFOLIO_DATA.igMusic.title}
                        </span>
                        <span
                          className={`text-[8px] font-medium ${
                            darkMode ? 'text-sky-300' : 'text-[#1E3A8A]'
                          }`}
                        >
                          {PORTFOLIO_DATA.igMusic.artist}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`ml-7 -mt-1 h-2 w-2 rounded-full border ${
                        darkMode
                          ? 'border-[#38BDF8]/35 bg-[#0C1832]'
                          : 'border-[#1E3A8A]/20 bg-white'
                      }`}
                    />
                    <div
                      className={`ml-9 mt-0.5 h-1.5 w-1.5 rounded-full border ${
                        darkMode
                          ? 'border-[#38BDF8]/35 bg-[#0C1832]'
                          : 'border-[#1E3A8A]/20 bg-white'
                      }`}
                    />
                  </div>

                  <div className="group relative">
                    <div className="rounded-full bg-gradient-to-tr from-[#0B192C] via-[#2563EB] via-[#38BDF8] to-white p-[3.5px] shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_35px_rgba(56,189,248,0.65)]">
                      <div
                        className={`rounded-full p-[3.5px] transition-colors duration-500 ${
                          darkMode ? 'bg-[#071024]' : 'bg-[#E6F1FF]'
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
                    darkMode ? 'text-white' : 'text-[#0B192C]'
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
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-md transition-all duration-300 group-hover/pill:opacity-100 ${
                          darkMode
                            ? 'bg-gradient-to-r from-[#2563EB]/65 via-[#38BDF8]/75 to-[#2563EB]/65'
                            : 'bg-gradient-to-r from-[#3B82F6]/45 via-[#38BDF8]/55 to-[#3B82F6]/45'
                        }`}
                      />

                      <div
                        className={`relative flex items-center gap-3.5 rounded-2xl border px-4 py-3 transition-all duration-300 group-hover/pill:-translate-y-0.5 ${
                          darkMode
                            ? 'border-[#38BDF8]/20 bg-[#0C1B38]/85 text-slate-200 group-hover/pill:border-[#7DD3FC] group-hover/pill:bg-[#11264D] group-hover/pill:text-white group-hover/pill:shadow-[0_0_24px_rgba(56,189,248,0.5)]'
                            : 'border-[#1E3A8A]/15 bg-white/85 text-[#0B192C] group-hover/pill:border-[#2563EB] group-hover/pill:bg-white group-hover/pill:shadow-[0_0_22px_rgba(37,99,235,0.35)]'
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                            darkMode
                              ? 'bg-[#38BDF8]/15 text-[#38BDF8] group-hover/pill:bg-[#38BDF8] group-hover/pill:text-[#040814] group-hover/pill:shadow-[0_0_14px_rgba(56,189,248,0.85)]'
                              : 'bg-blue-100 text-[#1D4ED8] group-hover/pill:bg-[#2563EB] group-hover/pill:text-white group-hover/pill:shadow-[0_0_12px_rgba(37,99,235,0.6)]'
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

            {/* RIGHT COLUMN: My Story & Journey Card + Stacked Social Profiles Glass Card Below */}
            <div className="flex flex-col gap-6">
              <div
                className={`thunder-hover relative overflow-hidden rounded-[32px] border p-7 sm:p-8 text-left backdrop-blur-2xl transition-all duration-500 ${
                  darkMode
                    ? 'border-[#38BDF8]/25 bg-[#081226]/50 shadow-[0_24px_60px_rgba(2,6,23,0.6)]'
                    : 'border-[#1E3A8A]/15 bg-white/55 shadow-[0_24px_60px_rgba(11,25,44,0.08)]'
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                    darkMode ? 'via-sky-300/50' : 'via-white'
                  }`}
                />

                <div
                  className={`space-y-4 text-sm sm:text-base leading-relaxed text-justify ${
                    darkMode ? 'text-slate-200' : 'text-[#1E293B]'
                  }`}
                >
                  {PORTFOLIO_DATA.about.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Stacked Facebook, Instagram & GitHub Profiles */}
              <div
                className={`thunder-hover relative w-full overflow-hidden rounded-[28px] border p-5 sm:p-6 backdrop-blur-2xl transition-all duration-500 ${
                  darkMode
                    ? 'border-[#38BDF8]/25 bg-[#081226]/45 shadow-[0_20px_50px_rgba(2,6,23,0.55)]'
                    : 'border-[#1E3A8A]/15 bg-white/50 shadow-[0_20px_50px_rgba(11,25,44,0.07)]'
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                    darkMode ? 'via-sky-300/50' : 'via-white'
                  }`}
                />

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
                          aria-hidden="true"
                          className={`pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-md transition-all duration-300 group-hover/social:opacity-100 ${
                            darkMode
                              ? 'bg-gradient-to-r from-[#2563EB]/65 via-[#38BDF8]/75 to-[#2563EB]/65'
                              : 'bg-gradient-to-r from-[#3B82F6]/45 via-[#38BDF8]/55 to-[#3B82F6]/45'
                          }`}
                        />

                        <div
                          className={`relative flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 group-hover/social:-translate-y-0.5 ${
                            darkMode
                              ? 'border-[#38BDF8]/20 bg-[#0C1B38]/85 text-slate-200 group-hover/social:border-[#7DD3FC] group-hover/social:bg-[#11264D] group-hover/social:text-white group-hover/social:shadow-[0_0_22px_rgba(56,189,248,0.5)]'
                              : 'border-[#1E3A8A]/15 bg-white/85 text-[#0B192C] group-hover/social:border-[#2563EB] group-hover/social:bg-white group-hover/social:shadow-[0_0_20px_rgba(37,99,235,0.35)]'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                                darkMode
                                  ? 'bg-[#38BDF8]/15 text-[#38BDF8] group-hover/social:bg-[#38BDF8] group-hover/social:text-[#040814] group-hover/social:shadow-[0_0_14px_rgba(56,189,248,0.85)]'
                                  : 'bg-blue-100 text-[#1D4ED8] group-hover/social:bg-[#2563EB] group-hover/social:text-white group-hover/social:shadow-[0_0_12px_rgba(37,99,235,0.6)]'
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
                              darkMode ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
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
        {/* EXPERIENCE & JOURNEY SECTION (INSTAGRAM 3-COLUMN PORTRAIT FEED)       */}
        {/* ===================================================================== */}
        <section
          id="experience"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-slate-800/80' : 'border-blue-300/60'
          }`}
        >
          <div
            className={`flex items-center gap-2 mb-3 ${
              darkMode ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
            }`}
          >
            <Briefcase size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">Experience</span>
          </div>
          <h3
            className={`text-2xl font-bold sm:text-3xl mb-8 ${
              darkMode ? 'text-white' : 'text-[#0B192C]'
            }`}
          >
            Journey & Experience
          </h3>

          <div className="space-y-8 max-w-4xl">
            {PORTFOLIO_DATA.experience.map((exp, index) => {
              const hasPhotos = exp.photos && exp.photos.length > 0;

              return (
                <div
                  key={index}
                  className={`thunder-hover relative overflow-hidden rounded-[28px] border p-6 sm:p-8 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-[#38BDF8]/20 bg-[#0B162C]/85 shadow-[0_14px_32px_rgba(2,6,23,0.5)]'
                      : 'border-[#1E3A8A]/15 bg-white/90 shadow-[0_14px_32px_rgba(11,25,44,0.06)]'
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                      darkMode ? 'via-sky-300/45' : 'via-white'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4
                      className={`text-lg sm:text-xl font-bold ${
                        darkMode ? 'text-white' : 'text-[#0B192C]'
                      }`}
                    >
                      {exp.role}
                    </h4>
                    <span
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                        darkMode
                          ? 'bg-[#172A4E] text-sky-300'
                          : 'bg-blue-100 text-[#1E3A8A]'
                      }`}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
                    <p
                      className={`text-sm font-medium ${
                        darkMode ? 'text-[#38BDF8]' : 'text-[#2563EB]'
                      }`}
                    >
                      {exp.organization}
                    </p>
                    {exp.location && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs ${
                          darkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        <MapPin size={13} />
                        {exp.location}
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-[#1E293B]'
                    }`}
                  >
                    {exp.description}
                  </p>

                  {/* Instagram-Style 3-Column 4:5 Portrait Grid (Clean, Zero Text Overlays) */}
                  {hasPhotos && (
                    <div
                      className={`mt-6 pt-5 border-t ${
                        darkMode ? 'border-white/10' : 'border-blue-200/70'
                      }`}
                    >
                      <div className="mb-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Camera
                            size={16}
                            className={darkMode ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}
                          />
                          <span
                            className={`text-xs font-bold uppercase tracking-[0.2em] ${
                              darkMode ? 'text-slate-200' : 'text-[#0B192C]'
                            }`}
                          >
                            Cebu Highlights
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => openLightbox(exp.photos, 0, exp.role)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-300 ${
                            darkMode
                              ? 'border-[#38BDF8]/35 bg-[#122447] text-sky-300 hover:border-[#7DD3FC] hover:bg-[#38BDF8] hover:text-[#040814]'
                              : 'border-[#1E3A8A]/20 bg-blue-50 text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white'
                          }`}
                        >
                          <Images size={13} />
                          <span>{exp.photos.length} Posts</span>
                        </button>
                      </div>

                      {/* IG 3-Column Portrait Grid with 1px-1.5px Gutters */}
                      <div className="grid grid-cols-3 gap-1 sm:gap-1.5 overflow-hidden rounded-xl">
                        {exp.photos.map((photo, photoIdx) => {
                          const imgKey = `${index}-${photoIdx}`;
                          const hasError = failedImages[imgKey];

                          return (
                            <button
                              key={photo.src + photoIdx}
                              type="button"
                              onClick={() => openLightbox(exp.photos, photoIdx, exp.role)}
                              aria-label={`Open Cebu photo ${photoIdx + 1}`}
                              className={`group/ig relative aspect-[4/5] w-full overflow-hidden focus:outline-none ${
                                darkMode ? 'bg-[#071024]' : 'bg-slate-200'
                              }`}
                            >
                              {!hasError ? (
                                <img
                                  src={photo.src}
                                  alt={photo.caption || `Cebu photo ${photoIdx + 1}`}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                                  }
                                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/ig:scale-105"
                                />
                              ) : (
                                /* Clean Minimal Placeholder (No Fake Place Names) */
                                <div
                                  className={`flex h-full w-full flex-col items-center justify-center p-2 text-center ${
                                    darkMode
                                      ? 'bg-gradient-to-b from-[#0E1E3F] to-[#060D1F] text-slate-400'
                                      : 'bg-gradient-to-b from-blue-50 to-slate-100 text-slate-500'
                                  }`}
                                >
                                  <Camera
                                    size={20}
                                    className={darkMode ? 'text-[#38BDF8]/70 mb-1.5' : 'text-blue-500/70 mb-1.5'}
                                  />
                                  <span className="text-[10px] font-medium tracking-wide opacity-75">
                                    {photo.src}
                                  </span>
                                </div>
                              )}

                              {/* Subtle IG Dark Dim on Hover */}
                              <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover/ig:bg-black/20" />

                              {/* Signature IG Multi-Photo Stack Icon in Top-Right Corner */}
                              <div className="pointer-events-none absolute top-2 right-2 sm:top-2.5 sm:right-2.5">
                                <IgCarouselBadge />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-slate-800/80' : 'border-blue-300/60'
          }`}
        >
          <div
            className={`mb-3 flex items-center gap-2 ${
              darkMode ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
            }`}
          >
            <Layers size={18} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">My Toolkit</span>
          </div>
          <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3
              className={`text-3xl font-semibold tracking-tight sm:text-4xl ${
                darkMode ? 'text-white' : 'text-[#0B192C]'
              }`}
            >
              My Tech Stack
            </h3>
            <p
              className={`max-w-md text-sm leading-relaxed sm:text-right ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Tools and frameworks I use to build digital experiences.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {PORTFOLIO_DATA.skills.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className={`thunder-hover relative overflow-hidden rounded-[24px] border p-5 backdrop-blur-2xl transition-all duration-300 sm:p-6 ${
                  darkMode
                    ? 'border-white/10 bg-[#0B162C]/75 shadow-[0_18px_45px_rgba(2,6,23,0.32)]'
                    : 'border-[#1E3A8A]/10 bg-white/80 shadow-[0_18px_45px_rgba(11,25,44,0.06)]'
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                    darkMode ? 'via-sky-300/45' : 'via-white'
                  }`}
                />

                <h4
                  className={`mb-5 flex items-center justify-between border-b pb-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    darkMode ? 'text-sky-300' : 'text-[#1E3A8A]'
                  }`}
                  style={{
                    borderColor: darkMode ? 'rgba(255,255,255,0.09)' : 'rgba(30,58,138,0.1)',
                  }}
                >
                  <span>{skillGroup.category}</span>
                  <span
                    className={`text-[10px] font-medium tabular-nums ${
                      darkMode ? 'text-slate-500' : 'text-slate-400'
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
                        className={`relative flex h-14 w-14 items-center justify-center rounded-[22%] border transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-sky-300 group-hover:shadow-[0_0_24px_rgba(56,189,248,0.65)] group-active:scale-95 ${
                          darkMode
                            ? 'border-[#38BDF8]/25 bg-gradient-to-b from-[#132547] to-[#081021] shadow-[0_8px_18px_rgba(2,6,23,0.65),inset_0_1px_1px_rgba(255,255,255,0.22)]'
                            : 'border-[#1E3A8A]/15 bg-gradient-to-b from-white to-[#EBF3FF] shadow-[0_8px_16px_rgba(11,25,44,0.1),inset_0_1px_1px_rgba(255,255,255,0.95)]'
                        }`}
                      >
                        <div
                          className={`pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-t-[20%] bg-gradient-to-b to-transparent ${
                            darkMode ? 'from-white/15' : 'from-white/80'
                          }`}
                        />
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className={`relative z-10 h-7 w-7 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] ${
                            darkMode && skill.invert ? 'invert' : ''
                          }`}
                        />
                      </div>

                      <span
                        className={`text-[11px] font-medium tracking-tight transition-colors text-center leading-tight ${
                          darkMode
                            ? 'text-slate-200 group-hover:text-sky-300'
                            : 'text-[#0B192C] group-hover:text-[#1D4ED8]'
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

        {/* Projects Section */}
        <section
          id="projects"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-slate-800/80' : 'border-blue-300/60'
          }`}
        >
          <div
            className={`flex items-center gap-2 mb-3 ${
              darkMode ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
            }`}
          >
            <Code2 size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">Portfolio</span>
          </div>
          <h3
            className={`text-2xl font-bold sm:text-3xl mb-8 ${
              darkMode ? 'text-white' : 'text-[#0B192C]'
            }`}
          >
            Featured Projects
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.projects.map((project) => (
              <div
                key={project.title}
                className={`thunder-hover group flex flex-col justify-between rounded-[26px] border p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? 'border-[#38BDF8]/20 bg-[#0B162C]/85 shadow-[0_14px_32px_rgba(2,6,23,0.5)]'
                    : 'border-[#1E3A8A]/15 bg-white/90 shadow-[0_14px_32px_rgba(11,25,44,0.06)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4
                      className={`text-lg font-bold transition ${
                        darkMode
                          ? 'text-white group-hover:text-sky-300'
                          : 'text-[#0B192C] group-hover:text-[#1D4ED8]'
                      }`}
                    >
                      {project.title}
                    </h4>
                    <div
                      className={`flex items-center gap-3 ${
                        darkMode ? 'text-slate-300' : 'text-[#475569]'
                      }`}
                    >
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`rounded-full p-1.5 transition hover:bg-sky-400/20 hover:shadow-[0_0_15px_rgba(56,189,248,0.55)] ${
                          darkMode ? 'hover:text-white' : 'hover:text-[#0B192C]'
                        }`}
                        aria-label="GitHub Repository"
                      >
                        <GithubIcon size={18} />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`rounded-full p-1.5 transition hover:bg-sky-400/20 hover:shadow-[0_0_15px_rgba(56,189,248,0.55)] ${
                          darkMode ? 'hover:text-white' : 'hover:text-[#0B192C]'
                        }`}
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      darkMode ? 'text-slate-300' : 'text-[#1E293B]'
                    }`}
                  >
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-3 py-1 rounded-full transition-shadow duration-300 hover:shadow-[0_0_12px_rgba(56,189,248,0.55)] ${
                        darkMode
                          ? 'bg-[#172A4E] text-sky-300'
                          : 'bg-blue-100 text-[#1E3A8A]'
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

        {/* Contact Section */}
        <section
          id="contact"
          data-scroll-reveal
          className={`border-t py-20 transition-colors duration-500 ${
            darkMode ? 'border-slate-800/80' : 'border-blue-300/60'
          }`}
        >
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <div
            className={`thunder-hover order-1 rounded-[32px] border p-6 text-center transition-all duration-500 sm:p-8 md:p-10 lg:order-2 ${
              darkMode
                ? 'border-[#38BDF8]/25 bg-gradient-to-b from-[#0F1E3C]/90 to-[#081022]/90 shadow-[0_20px_50px_rgba(2,6,23,0.6)]'
                : 'border-[#1E3A8A]/20 bg-gradient-to-b from-white/95 to-[#EBF3FF]/95 shadow-[0_20px_50px_rgba(11,25,44,0.08)]'
            }`}
          >
            <h3
              className={`text-2xl font-bold sm:text-3xl ${
                darkMode ? 'text-white' : 'text-[#0B192C]'
              }`}
            >
              Let’s connect and build together
            </h3>
            <p
              className={`mx-auto mt-4 max-w-xl ${
                darkMode ? 'text-slate-300' : 'text-[#1E293B]'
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
                  <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Your name
                  </span>
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={`w-full min-w-0 rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 ${
                      darkMode
                        ? 'border-white/10 bg-[#050A18]/70 text-white placeholder:text-slate-500'
                        : 'border-[#1E3A8A]/15 bg-white text-[#0B192C] placeholder:text-slate-400'
                    }`}
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-1.5">
                  <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Your email
                  </span>
                  <input
                    name="senderEmail"
                    type="email"
                    autoComplete="email"
                    required
                    className={`w-full min-w-0 rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 ${
                      darkMode
                        ? 'border-white/10 bg-[#050A18]/70 text-white placeholder:text-slate-500'
                        : 'border-[#1E3A8A]/15 bg-white text-[#0B192C] placeholder:text-slate-400'
                    }`}
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label className="grid gap-1.5">
                <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  Message
                </span>
                <textarea
                  name="message"
                  rows="4"
                  required
                  className={`w-full min-w-0 resize-y rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 ${
                    darkMode
                      ? 'border-white/10 bg-[#050A18]/70 text-white placeholder:text-slate-500'
                      : 'border-[#1E3A8A]/15 bg-white text-[#0B192C] placeholder:text-slate-400'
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
                      ? 'bg-white text-[#050A18] shadow-sky-500/20 hover:bg-sky-100'
                      : 'bg-[#0B192C] text-white shadow-[#0B192C]/25 hover:bg-[#172C4D]'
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
                      ? 'text-slate-500'
                      : 'text-slate-500'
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
                  darkMode ? 'text-sky-300' : 'text-[#2563EB]'
                }`}
              >
                Get in touch
              </p>
              <h4 className={`mt-1 text-lg font-semibold ${darkMode ? 'text-white' : 'text-[#0B192C]'}`}>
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
                  className={`flex items-center gap-4 rounded-[22px] border p-4 text-left shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-white/10 bg-white/[0.035] text-slate-200 shadow-black/10 hover:border-sky-300/40 hover:bg-sky-300/[0.07]'
                      : 'border-[#1E3A8A]/10 bg-white/55 text-[#0B192C] shadow-blue-950/5 hover:border-blue-300/60 hover:bg-white/80'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      darkMode
                        ? 'border-sky-300/15 bg-sky-300/[0.08] text-sky-300'
                        : 'border-blue-200 bg-blue-50 text-[#2563EB]'
                    }`}
                  >
                    <ContactIcon size={19} />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        darkMode ? 'text-slate-500' : 'text-slate-500'
                      }`}
                    >
                      {contact.label}
                    </span>
                    <span className="mt-1 block truncate text-xs font-medium">{contact.value}</span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className={`ml-auto shrink-0 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}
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
            ? 'border-slate-800/80 text-slate-400'
            : 'border-blue-300/60 text-[#334155]'
        }`}
      >
        <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Built with React, Vite & Tailwind CSS.</p>
      </footer>

      {/* ===================================================================== */}
      {/* FULL-SCREEN LIGHTBOX VIEWER FOR CEBU PHOTO ALBUM                      */}
      {/* ===================================================================== */}
      {lightboxState.isOpen && activeLightboxPhoto && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#040814]/95 p-4 sm:p-6 backdrop-blur-2xl"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#38BDF8]/40 bg-[#0B192C] px-3 py-1 text-xs font-bold text-sky-300 tabular-nums">
                {lightboxState.currentIndex + 1} / {lightboxState.photos.length}
              </span>
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider text-slate-300">
                {lightboxState.title}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#040814]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Center Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-auto flex w-full max-w-5xl items-center justify-center gap-3 sm:gap-6"
          >
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous photo"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#0B192C]/90 text-white shadow-lg transition hover:scale-105 hover:border-[#7DD3FC] hover:bg-[#38BDF8] hover:text-[#040814]"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="relative flex max-h-[70vh] w-full flex-col items-center overflow-hidden rounded-3xl border border-[#38BDF8]/30 bg-[#071024] shadow-[0_25px_70px_rgba(2,6,23,0.9)]">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.caption || 'Cebu photo'}
                className="max-h-[62vh] w-full object-contain bg-[#03060E]"
              />

              {/* Only shows location/caption bar once you provide the place names */}
              {(activeLightboxPhoto.location || activeLightboxPhoto.caption) && (
                <div className="w-full border-t border-white/10 bg-[#081226] px-5 py-3.5 text-left">
                  {activeLightboxPhoto.location && (
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                      <MapPin size={13} />
                      <span>{activeLightboxPhoto.location}</span>
                    </div>
                  )}
                  {activeLightboxPhoto.caption && (
                    <p className="mt-1 text-xs sm:text-sm text-slate-200">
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
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#0B192C]/90 text-white shadow-lg transition hover:scale-105 hover:border-[#7DD3FC] hover:bg-[#38BDF8] hover:text-[#040814]"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Bottom Filmstrip Thumbnails */}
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
                      ? 'scale-105 border-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.75)]'
                      : 'border-white/15 opacity-55 hover:opacity-100'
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