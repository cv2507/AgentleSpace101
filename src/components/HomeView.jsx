import React from 'react';
import { MODULE_ORDER } from '../data/modules';

const CARD_CONTENT = {
  asexual: {
    title: 'Asexual 101',
    description:
      'Understanding sexual attraction, the ace spectrum, and unlearning common myths.',
    ctaLabel: 'Start Asexual 101 →',
    cardClass: 'module-card-ace',
    ctaClass: 'module-pill-cta-ace',
    stripes: ['#1E1B24', '#9CA3AF', '#FFFFFF', '#7E22CE'],
  },
  aromantic: {
    title: 'Aromantic 101',
    description:
      'Exploring romantic attraction, deep platonic love, and aro experiences.',
    ctaLabel: 'Start Aromantic 101 →',
    cardClass: 'module-card-aro',
    ctaClass: 'module-pill-cta-aro',
    stripes: ['#15803D', '#86EFAC', '#FFFFFF', '#9CA3AF', '#1E293B'],
  },
  aroace: {
    title: 'AroAce 101',
    description:
      'Where both identities meet, thriving without romance or sex, and how to be an ally.',
    ctaLabel: 'Start AroAce 101 →',
    cardClass: 'module-card-aroace',
    ctaClass: 'module-pill-cta-aroace',
    stripes: ['#F97316', '#FACC15', '#FFFFFF', '#38BDF8', '#1D4ED8'],
  },
};

function CardIllustration({ moduleId }) {
  if (moduleId === 'asexual') {
    return (
      <svg
        className="module-svg-art"
        width="72"
        height="72"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aceRainbowRay" x1="40" y1="36" x2="72" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#F472B6" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#FBBF24" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="aceHeartGlass" x1="20" y1="18" x2="58" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="aceHeartStroke" x1="18" y1="18" x2="60" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
        {/* Subtle rainbow sheen behind heart */}
        <path d="M40 37L71 15L74 28L43 45Z" fill="url(#aceRainbowRay)" />
        {/* Iridescent faceted glass heart */}
        <path
          d="M40 62C40 62 17 47.2 17 31.4C17 23.8 22.8 18.5 29.5 18.5C34.2 18.5 38.1 21 40 24.4C41.9 21 45.8 18.5 50.5 18.5C57.2 18.5 63 23.8 63 31.4C63 47.2 40 62 40 62Z"
          fill="url(#aceHeartGlass)"
          stroke="url(#aceHeartStroke)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Glass facet highlights */}
        <path
          d="M40 24.4L34 40L40 61.5M40 24.4L47 39L40 61.5"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M23.5 27.5C25 24 28 22.5 31 23"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* 4-point sparkles */}
        <path d="M15 47L16.7 51.3L21 53L16.7 54.7L15 59L13.3 54.7L9 53L13.3 51.3L15 47Z" fill="#A78BFA" />
        <path d="M62 13L63.3 16.7L67 18L63.3 19.3L62 23L60.7 19.3L57 18L60.7 16.7L62 13Z" fill="#F472B6" />
        <circle cx="24" cy="14" r="1.6" fill="#C084FC" />
      </svg>
    );
  }

  if (moduleId === 'aromantic') {
    return (
      <svg
        className="module-svg-art"
        width="72"
        height="72"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aroDiamond" x1="28" y1="16" x2="52" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* Left & right sage botanical leaves */}
        <path
          d="M32 54C20 50 15 39 18 28C28 31 35 40 34 52"
          fill="#86EFAC"
          stroke="#15803D"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M21 34L31 48" stroke="#15803D" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <path
          d="M48 54C60 50 65 39 62 28C52 31 45 40 46 52"
          fill="#6EE7B7"
          stroke="#047857"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M59 34L49 48" stroke="#047857" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        {/* Smaller upper accent leaves */}
        <path
          d="M27 31C24 23 27 17 33 15C35 21 33 27 28 31Z"
          fill="#BBF7D0"
          stroke="#15803D"
          strokeWidth="1.4"
        />
        {/* Faceted emerald crystal diamond */}
        <path
          d="M40 16L54 38L40 62L26 38L40 16Z"
          fill="url(#aroDiamond)"
          stroke="#047857"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M40 16V62M26 38H54M33 27L40 38L47 27"
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Tiny sparkles */}
        <path d="M58 14L59.4 17.6L63 19L59.4 20.4L58 24L56.6 20.4L53 19L56.6 17.6L58 14Z" fill="#10B981" />
        <path d="M17 53L18.2 55.8L21 57L18.2 58.2L17 61L15.8 58.2L13 57L15.8 55.8L17 53Z" fill="#34D399" />
      </svg>
    );
  }

  return (
    <svg
      className="module-svg-art"
      width="72"
      height="72"
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aroaceSun" x1="38" y1="22" x2="38" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="60%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id="aroaceWave" x1="16" y1="45" x2="62" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      {/* Soft warm halo */}
      <circle cx="38" cy="41" r="22" fill="#FEF3C7" opacity="0.65" />
      {/* Golden rising sun */}
      <path d="M23 44C23 35.7 29.7 29 38 29C46.3 29 53 35.7 53 44H23Z" fill="url(#aroaceSun)" />
      {/* Sun rays */}
      <path
        d="M38 20V24M24.5 25.5L27.3 28.3M51.5 25.5L48.7 28.3M17 38H20.5"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Soft sky-blue waves */}
      <path
        d="M14 45C20 42 26 42 32 45C38 48 44 48 50 45C55 42.5 60 42.5 65 45V56C59 59 53 59 47 56C41 53 35 53 29 56C23 59 18 59 14 56V45Z"
        fill="url(#aroaceWave)"
        stroke="#3B82F6"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 51C24 48.5 30 48.5 36 51C42 53.5 48 53.5 54 51C57 49.8 60 49.8 62 50.6"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Overlapping golden 4-point compass star top-right */}
      <circle cx="54" cy="28" r="11" fill="#FFFFFF" fillOpacity="0.72" stroke="#F59E0B" strokeWidth="1.4" />
      <path
        d="M54 15L56.9 25.1L67 28L56.9 30.9L54 41L51.1 30.9L41 28L51.1 25.1L54 15Z"
        fill="#FBBF24"
        stroke="#D97706"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="54" cy="28" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

function BannerPrismIllustration() {
  return (
    <svg
      className="spectrum-prism-svg"
      width="76"
      height="76"
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bannerPrismBody" x1="22" y1="18" x2="62" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#EDE9FE" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="bannerPrismEdge" x1="18" y1="18" x2="66" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="38%" stopColor="#34D399" />
          <stop offset="70%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      {/* Refracted rainbow ribbon beams */}
      <path d="M51 39L82 22L84 28L53 43Z" fill="#C4B5FD" opacity="0.82" />
      <path d="M53 43L84 34L85 40L54 47Z" fill="#6EE7B7" opacity="0.82" />
      <path d="M54 47L84 46L83 52L53 51Z" fill="#FDBA74" opacity="0.85" />
      <path d="M52 51L82 58L80 64L50 55Z" fill="#93C5FD" opacity="0.85" />
      {/* Incoming soft ray */}
      <path d="M6 48L29 41" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
      {/* 3D faceted prism */}
      <path
        d="M41 16L62 63L20 57L41 16Z"
        fill="url(#bannerPrismBody)"
        stroke="url(#bannerPrismEdge)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M41 16L45 61" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.8" />
      <path d="M20 57L45 61L62 63" stroke="#A78BFA" strokeOpacity="0.45" strokeWidth="1.5" />
      {/* Sparkles */}
      <path d="M18 22L19.6 26.4L24 28L19.6 29.6L18 34L16.4 29.6L12 28L16.4 26.4L18 22Z" fill="#A78BFA" />
      <path d="M68 12L69.3 15.7L73 17L69.3 18.3L68 22L66.7 18.3L63 17L66.7 15.7L68 12Z" fill="#FB923C" />
    </svg>
  );
}

export default function HomeView({ completedModules, onNavigate }) {
  return (
    <div className="view-enter">
      <section className="hero-floating" aria-labelledby="hero-heading">
        <span className="hero-eyebrow">
          ✨ Built for beginners • Learn at your own pace • Zero judgment
        </span>
        <h1 id="hero-heading" className="hero-title">
          Welcome to <span className="hero-standalone-a">A</span> Gentle Space 101
        </h1>
        <p className="hero-tagline">
          A welcoming 101 space for Asexual, Aromantic, &amp; AroAce identities.
        </p>
        <p className="hero-note">
          Explore at your own pace with flashcards written in clear, everyday language and gentle
          practice, with zero jargon, zero logins, and zero judgment. Whether you are curious about
          yourself or learning to support someone you care about, you are warmly welcome here.
        </p>
      </section>

      <section aria-label="101 Learning Modules">
        <div className="module-grid">
          {MODULE_ORDER.map((moduleId) => {
            const card = CARD_CONTENT[moduleId];
            const isDone = Boolean(completedModules[moduleId]);

            return (
              <button
                key={moduleId}
                type="button"
                className={`module-card ${card.cardClass}`}
                onClick={() => onNavigate(moduleId)}
              >
                <div className="pride-ribbon" aria-hidden="true">
                  {card.stripes.map((color, idx) => (
                    <span key={idx} style={{ backgroundColor: color }} />
                  ))}
                </div>

                {isDone && (
                  <span className="completed-badge" aria-label={`${card.title} completed`}>
                    ✓ Completed
                  </span>
                )}

                <div className="module-card-inner">
                  <div className="module-illustration-wrap" aria-hidden="true">
                    <CardIllustration moduleId={moduleId} />
                  </div>

                  <h2 className="module-card-title">{card.title}</h2>
                  <p className="module-card-desc">{card.description}</p>

                  <span className="myth-indicator-badge">✨ Includes Myth vs. Truth cards</span>

                  <span className={`module-pill-cta ${card.ctaClass}`}>{card.ctaLabel}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="spectrum-banner" aria-labelledby="spectrum-banner-title">
        <span className="banner-sparkle banner-sparkle-1" aria-hidden="true">
          ✦
        </span>
        <span className="banner-sparkle banner-sparkle-2" aria-hidden="true">
          ✨
        </span>
        <span className="banner-sparkle banner-sparkle-3" aria-hidden="true">
          ✦
        </span>

        <div className="spectrum-banner-left">
          <BannerPrismIllustration />
          <div className="spectrum-banner-copy">
            <h2 id="spectrum-banner-title">Curious where your own feelings might resonate?</h2>
            <p>
              Take our gentle self reflection with 22 questions. No labels are forced, and there are
              no right or wrong answers.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn spectrum-banner-btn"
          onClick={() => onNavigate('spectrum')}
        >
          Begin Your Reflection ✨
        </button>
      </section>
    </div>
  );
}
