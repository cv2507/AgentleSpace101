import React, { useState } from 'react';
import { SPECTRUM_QUESTIONS, evaluateSpectrum } from '../data/spectrumQuiz';

function OutcomePrismIllustration({ outcomeKey }) {
  if (outcomeKey === 'aroace') {
    return (
      <svg
        className="outcome-prism-svg"
        width="76"
        height="76"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="resAroaceHeart" x1="16" y1="18" x2="72" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="45%" stopColor="#FDBA74" />
            <stop offset="72%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
          <linearGradient id="resAroaceStroke" x1="16" y1="18" x2="72" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <path
          d="M44 74C44 74 14 54.4 14 33.8C14 23.8 21.8 16.5 31 16.5C37 16.5 41.7 19.6 44 24.1C46.3 19.6 51 16.5 57 16.5C66.2 16.5 74 23.8 74 33.8C74 54.4 44 74 44 74Z"
          fill="url(#resAroaceHeart)"
          stroke="url(#resAroaceStroke)"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M31 16.5L33 41L44 24.1M57 16.5L55 41L44 24.1M16 35L33 41L55 41L72 35M33 41L44 73.5L55 41"
          stroke="#FFFFFF"
          strokeOpacity="0.78"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Golden 4-point compass star */}
        <path
          d="M44 25L47.8 39.2L62 43L47.8 46.8L44 61L40.2 46.8L26 43L40.2 39.2L44 25Z"
          fill="#FEF08A"
          stroke="#F59E0B"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="43" r="2.2" fill="#FFFFFF" />
        {/* Sparkles */}
        <path d="M16 14L17.4 17.6L21 19L17.4 20.4L16 24L14.6 20.4L11 19L14.6 17.6L16 14Z" fill="#FB923C" />
        <path d="M72 15L73.2 18L76.2 19.2L73.2 20.4L72 23.4L70.8 20.4L67.8 19.2L70.8 18L72 15Z" fill="#60A5FA" />
      </svg>
    );
  }

  if (outcomeKey === 'asexual') {
    return (
      <svg
        className="outcome-prism-svg"
        width="76"
        height="76"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="resAceBeam" x1="42" y1="42" x2="78" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#F472B6" stopOpacity="0.55" />
            <stop offset="68%" stopColor="#FDE047" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="resAceHeart" x1="16" y1="18" x2="72" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3E8FF" />
            <stop offset="52%" stopColor="#C4B5FD" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
        </defs>
        <path d="M44 41L77 18L80 31L46 49Z" fill="url(#resAceBeam)" />
        <path
          d="M44 74C44 74 16 55.2 16 35C16 25.4 23.4 18.5 32 18.5C37.6 18.5 41.9 21.5 44 25.6C46.1 21.5 50.4 18.5 56 18.5C64.6 18.5 72 25.4 72 35C72 55.2 44 74 44 74Z"
          fill="url(#resAceHeart)"
          stroke="#7C3AED"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M32 18.5L34 42L44 25.6M56 18.5L54 42L44 25.6M18 36L34 42L54 42L70 36M34 42L44 73.5L54 42"
          stroke="#FFFFFF"
          strokeOpacity="0.82"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M16 51L17.4 54.6L21 56L17.4 57.4L16 61L14.6 57.4L11 56L14.6 54.6L16 51Z" fill="#A855F7" />
        <path d="M68 14L69.2 17L72.2 18.2L69.2 19.4L68 22.4L66.8 19.4L63.8 18.2L66.8 17L68 14Z" fill="#EC4899" />
      </svg>
    );
  }

  if (outcomeKey === 'aromantic') {
    return (
      <svg
        className="outcome-prism-svg"
        width="76"
        height="76"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="resAroCrystal" x1="32" y1="12" x2="56" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECFDF5" />
            <stop offset="48%" stopColor="#6EE7B7" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>
        {/* Delicate botanical leaves */}
        <path
          d="M34 62C19 57 13 44 17 31C28 34 36 45 35 59"
          fill="#86EFAC"
          stroke="#15803D"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M21 38L32 54" stroke="#15803D" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        <path
          d="M54 62C69 57 75 44 71 31C60 34 52 45 53 59"
          fill="#6EE7B7"
          stroke="#047857"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M67 38L56 54" stroke="#047857" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        <path d="M26 35C24 26 28 19 34 17C36 24 33 30 27 35Z" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.3" />
        <path d="M62 35C64 26 60 19 54 17C52 24 55 30 61 35Z" fill="#A7F3D0" stroke="#047857" strokeWidth="1.3" />
        {/* Tall faceted emerald crystal */}
        <path
          d="M44 12L57 38L52 68L44 75L36 68L31 38L44 12Z"
          fill="url(#resAroCrystal)"
          stroke="#065F46"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M44 12V75M31 38H57M36 27L44 38L52 27M36 68L44 38L52 68"
          stroke="#FFFFFF"
          strokeOpacity="0.78"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Sparkles */}
        <path d="M18 60L19.2 63L22.2 64.2L19.2 65.4L18 68.4L16.8 65.4L13.8 64.2L16.8 63L18 60Z" fill="#10B981" />
        <path d="M69 17L70.2 20L73.2 21.2L70.2 22.4L69 25.4L67.8 22.4L64.8 21.2L67.8 20L69 17Z" fill="#34D399" />
      </svg>
    );
  }

  if (outcomeKey === 'gray') {
    return (
      <svg
        className="outcome-prism-svg"
        width="76"
        height="76"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="resGrayCenter" x1="34" y1="14" x2="54" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#DDD6FE" />
            <stop offset="75%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#FBCFE8" />
          </linearGradient>
          <linearGradient id="resGrayLeft" x1="18" y1="32" x2="36" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#A7F3D0" />
          </linearGradient>
          <linearGradient id="resGrayRight" x1="52" y1="30" x2="70" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#C4B5FD" />
          </linearGradient>
        </defs>
        {/* Left crystal */}
        <path
          d="M28 32L37 46L33 69L20 64L19 45L28 32Z"
          fill="url(#resGrayLeft)"
          stroke="#818CF8"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Right crystal */}
        <path
          d="M60 30L69 44L68 64L55 69L51 46L60 30Z"
          fill="url(#resGrayRight)"
          stroke="#6366F1"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Center crystal */}
        <path
          d="M44 13L56 36L52 71L44 75L36 71L32 36L44 13Z"
          fill="url(#resGrayCenter)"
          stroke="#6D28D9"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M44 13V75M32 36H56M36 71L44 36L52 71"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Sparkles */}
        <path d="M18 22L19.4 25.6L23 27L19.4 28.4L18 32L16.6 28.4L13 27L16.6 25.6L18 22Z" fill="#A78BFA" />
        <path d="M70 20L71.2 23L74.2 24.2L71.2 25.4L70 28.4L68.8 25.4L65.8 24.2L68.8 23L70 20Z" fill="#F472B6" />
      </svg>
    );
  }

  // Default: allo: Luminous pastel rainbow faceted heart prism
  return (
    <svg
      className="outcome-prism-svg"
      width="76"
      height="76"
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="resAlloOuter" x1="14" y1="16" x2="74" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DDD6FE" />
          <stop offset="35%" stopColor="#FBCFE8" />
          <stop offset="68%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id="resAlloFacetA" x1="20" y1="18" x2="48" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="resAlloFacetB" x1="46" y1="20" x2="72" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id="resAlloBorder" x1="14" y1="16" x2="74" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="50%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      <path
        d="M44 73C44 73 14 53.8 14 33.6C14 23.8 21.8 16.5 31 16.5C37 16.5 41.7 19.6 44 24.1C46.3 19.6 51 16.5 57 16.5C66.2 16.5 74 23.8 74 33.6C74 53.8 44 73 44 73Z"
        fill="url(#resAlloOuter)"
        stroke="url(#resAlloBorder)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M44 24.1L32 41L44 72.5L16 34.8L31 16.5L44 24.1Z" fill="url(#resAlloFacetA)" />
      <path d="M44 24.1L56 41L44 72.5L72 34.8L57 16.5L44 24.1Z" fill="url(#resAlloFacetB)" />
      <path
        d="M31 16.5L32 41L44 24.1M57 16.5L56 41L44 24.1M16 34.8L32 41L56 41L72 34.8M32 41L44 72.5L56 41"
        stroke="#FFFFFF"
        strokeOpacity="0.86"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M16 14L17.4 17.6L21 19L17.4 20.4L16 24L14.6 20.4L11 19L14.6 17.6L16 14Z" fill="#C4B5FD" />
      <path d="M74 17L75.2 20L78.2 21.2L75.2 22.4L74 25.4L72.8 22.4L69.8 21.2L72.8 20L74 17Z" fill="#FDBA74" />
    </svg>
  );
}

export default function SpectrumQuizView({ onNavigate }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const totalQuestions = SPECTRUM_QUESTIONS.length;
  const currentQuestion = SPECTRUM_QUESTIONS[stepIndex];
  const currentChoice = answers[stepIndex];

  const handleSelectOption = (points) => {
    setAnswers((prev) => ({
      ...prev,
      [stepIndex]: points,
    }));
  };

  const handleNext = () => {
    if (currentChoice === undefined) return;
    if (stepIndex === totalQuestions - 1) {
      setShowResults(true);
    } else {
      setStepIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResults(false);
  };

  const result = showResults ? evaluateSpectrum(answers) : null;
  const progressPct = Math.round(((stepIndex + 1) / totalQuestions) * 100);

  return (
    <div className="spectrum-shell view-enter">
      {!showResults ? (
        <>
          <div className="disclaimer-banner">
            <h1>Explore Your Spectrum</h1>
            <p>
              Take a slow breath. There are no right or wrong answers here, and this isn&apos;t a
              test or a diagnostic tool. Labels are simply optional tools to help describe your
              feelings, and it&apos;s always okay for them to shift over time.
            </p>
          </div>

          <section className="spectrum-question-card" aria-label="Self reflection questions">
            <div className="quiz-step-row">
              <span>
                Question {stepIndex + 1} of {totalQuestions}
              </span>
              <span>Untimed Reflection</span>
            </div>

            <div className="progress-track" style={{ borderRadius: 999, marginBottom: 22 }}>
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <h2 className="quiz-question-title">{currentQuestion.question}</h2>

            <div
              className="spectrum-radio-list"
              role="radiogroup"
              aria-label={currentQuestion.question}
            >
              {currentQuestion.options.map((option) => {
                const isSelected = currentChoice === option.points;
                return (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`spectrum-radio-pill ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => handleSelectOption(option.points)}
                  >
                    <span className="radio-dot" aria-hidden="true">
                      {isSelected && <span className="radio-dot-inner" />}
                    </span>
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="deck-nav-footer" style={{ marginTop: 10 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleBack}
                disabled={stepIndex === 0}
              >
                ← Back
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleNext}
                disabled={currentChoice === undefined}
              >
                {stepIndex === totalQuestions - 1 ? 'See My Reflection →' : 'Next →'}
              </button>
            </div>
          </section>
        </>
      ) : (
        <div className="spectrum-result-wrap view-enter">
          <section
            className={`spectrum-result-card outcome-theme-${result.theme}`}
            aria-live="polite"
          >
            <span className="result-summary-pill">✨ Your Reflection Summary</span>

            <h1 className="result-card-title">{result.title}</h1>

            <div className="result-icon-center">
              <OutcomePrismIllustration outcomeKey={result.key} />
            </div>

            <div className="result-axis-pills">
              {result.axisPills.map((pill) => (
                <span key={pill.label} className={`axis-pill axis-pill-${pill.tone}`}>
                  {pill.label}
                </span>
              ))}
            </div>

            <p className="result-summary-copy">{result.summary}</p>

            <div className="outcome-callout">
              <h2>{result.callout.heading}</h2>
              <p>{result.callout.body}</p>
            </div>

            <div className="result-primary-cta-row">
              <button
                type="button"
                className="btn outcome-primary-btn"
                onClick={() => onNavigate(result.primaryCta.view)}
              >
                {result.primaryCta.label}
              </button>
            </div>
          </section>

          <div className="retake-reflection-row">
            <button
              type="button"
              className="btn retake-reflection-btn"
              onClick={handleRetake}
            >
              Retake Reflection ✨
            </button>
            <p className="retake-mirror-note">
              This reflection is an educational mirror, not a diagnostic tool. Only you know your
              heart.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
