import React, { useEffect, useState } from 'react';

export default function ModuleView({
  moduleData,
  isCompleted,
  onMarkCompleted,
  onNavigate,
  isChatOpen,
}) {
  const [activeTab, setActiveTab] = useState('flashcards');
  const [cardIndex, setCardIndex] = useState(0);
  const [revealedCards, setRevealedCards] = useState({});

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const cards = moduleData.flashcards;
  const currentCard = cards[cardIndex];
  const totalCards = cards.length;
  const isLastCard = cardIndex === totalCards - 1;

  const questions = moduleData.quiz;
  const currentQuestion = questions[quizIndex];
  const totalQuestions = questions.length;

  // Reset local deck/quiz view cleanly when switching between modules
  useEffect(() => {
    setActiveTab('flashcards');
    setCardIndex(0);
    setRevealedCards({});
    setQuizIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setQuizFinished(false);
  }, [moduleData.id]);

  // Mark module completed as soon as visitor reaches the final flashcard
  useEffect(() => {
    if (activeTab === 'flashcards' && cardIndex === totalCards - 1 && !isCompleted) {
      onMarkCompleted(moduleData.id);
    }
  }, [activeTab, cardIndex, totalCards, isCompleted, moduleData.id, onMarkCompleted]);

  // Desktop Left/Right keyboard arrow support for flashcards
  useEffect(() => {
    if (activeTab !== 'flashcards') return undefined;

    const handleKeyDown = (event) => {
      if (isChatOpen) return;
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'ArrowLeft') {
        setCardIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === 'ArrowRight') {
        if (cardIndex < totalCards - 1) {
          setCardIndex((prev) => Math.min(totalCards - 1, prev + 1));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, cardIndex, totalCards, isChatOpen]);

  const toggleRevealCard = (cardId) => {
    setRevealedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const handleNextCard = () => {
    if (isLastCard) {
      setActiveTab('quiz');
      return;
    }
    setCardIndex((prev) => Math.min(totalCards - 1, prev + 1));
  };

  const handlePrevCard = () => {
    setCardIndex((prev) => Math.max(0, prev - 1));
  };

  const handleSelectOption = (letter) => {
    if (selectedOption !== null) return;
    setSelectedOption(letter);
    if (letter === currentQuestion.correctLetter) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex === totalQuestions - 1) {
      setQuizFinished(true);
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRetakeQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setQuizFinished(false);
  };

  const handleReviewFlashcards = () => {
    setCardIndex(0);
    setActiveTab('flashcards');
  };

  const progressPct =
    activeTab === 'flashcards'
      ? Math.round(((cardIndex + 1) / totalCards) * 100)
      : Math.round(((quizFinished ? totalQuestions : quizIndex + 1) / totalQuestions) * 100);

  const isCurrentRevealed = Boolean(revealedCards[currentCard.id]);

  return (
    <div className="module-shell view-enter">
      <header className="module-header">
        <span className="module-pill-badge">
          <span aria-hidden="true">{moduleData.emoji}</span>
          <span>{moduleData.badgeText}</span>
          {isCompleted && <span>• ✓ Completed</span>}
        </span>
        <h1>{moduleData.title}</h1>
        <p>{moduleData.subtitle}</p>
      </header>

      <div className="segmented-toggle-wrap">
        <div className="segmented-toggle" role="tablist" aria-label={`${moduleData.title} mode`}>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'flashcards'}
            className={`segmented-btn ${activeTab === 'flashcards' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('flashcards')}
          >
            101 Flashcards
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            className={`segmented-btn ${activeTab === 'quiz' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('quiz')}
          >
            101 Practice Quiz
          </button>
        </div>
      </div>

      {activeTab === 'flashcards' ? (
        <section className="deck-card" aria-label={`${moduleData.title} Flashcards`}>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="deck-body">
            <div className="deck-meta-row">
              <span>
                Card {cardIndex + 1} of {totalCards}
              </span>
              <span className="deck-keyboard-hint">Tip: Use ← and → arrow keys</span>
            </div>

            {currentCard.type === 'standard' ? (
              <div key={currentCard.id} className="standard-card-content" aria-live="polite">
                <div className="flashcard-emoji" aria-hidden="true">
                  {currentCard.icon}
                </div>
                <h2 className="flashcard-title">{currentCard.title}</h2>
                <p className="flashcard-text">{currentCard.text}</p>
              </div>
            ) : (
              <div key={currentCard.id} aria-live="polite">
                <button
                  type="button"
                  className={`myth-truth-btn ${isCurrentRevealed ? 'is-revealed' : ''}`}
                  aria-pressed={isCurrentRevealed}
                  onClick={() => toggleRevealCard(currentCard.id)}
                >
                  {!isCurrentRevealed ? (
                    <>
                      <span className="myth-badge">Common Myth</span>
                      <span className="myth-statement">“{currentCard.myth}”</span>
                      <span className="reveal-pill">Tap to reveal the Gentle Truth ✨</span>
                    </>
                  ) : (
                    <>
                      <span className="truth-badge">✨ Gentle Truth</span>
                      <span className="truth-statement">{currentCard.truth}</span>
                      <span className="flip-back-hint">Tap again to view the myth</span>
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="deck-nav-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePrevCard}
                disabled={cardIndex === 0}
              >
                ← Previous
              </button>
              <button type="button" className="btn btn-primary" onClick={handleNextCard}>
                {isLastCard ? 'Start 101 Practice Quiz →' : 'Next →'}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="quiz-card" aria-label={`${moduleData.title} Practice Quiz`}>
          {!quizFinished ? (
            <>
              <div className="quiz-step-row">
                <span>
                  Question {quizIndex + 1} of {totalQuestions}
                </span>
                <span>Untimed • Gentle Practice</span>
              </div>

              <div className="progress-track" style={{ borderRadius: 999, marginBottom: 22 }}>
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>

              <h2 className="quiz-question-title">{currentQuestion.question}</h2>

              <div className="quiz-options-grid">
                {currentQuestion.options.map((opt) => {
                  const letterKey = opt.letter.toLowerCase();
                  const isSelected = selectedOption === opt.letter;
                  const isCorrect = opt.letter === currentQuestion.correctLetter;
                  const hasAnswered = selectedOption !== null;

                  let stateClass = '';
                  if (hasAnswered) {
                    if (isCorrect) {
                      stateClass = 'is-best-answer';
                    } else if (isSelected) {
                      stateClass = 'is-gentle-selected';
                    } else {
                      stateClass = 'is-dimmed';
                    }
                  }

                  return (
                    <button
                      key={opt.letter}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(opt.letter)}
                      className={`quiz-option-card quiz-option-${letterKey} ${stateClass}`}
                    >
                      <span className="option-letter-badge" aria-hidden="true">
                        {opt.letter}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div
                  className={`quiz-feedback-banner ${
                    selectedOption === currentQuestion.correctLetter ? 'is-correct' : 'is-gentle'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="quiz-feedback-heading">
                    {selectedOption === currentQuestion.correctLetter ? (
                      <>
                        <span aria-hidden="true">✓</span>
                        <span>Spot on! Nice job.</span>
                      </>
                    ) : (
                      <span>
                        Good thought! Here&apos;s the gentle takeaway (Option{' '}
                        {currentQuestion.correctLetter}):
                      </span>
                    )}
                  </div>
                  <p className="quiz-feedback-text">{currentQuestion.explanation}</p>
                </div>
              )}

              {selectedOption !== null && (
                <div className="quiz-footer-actions">
                  <button type="button" className="btn btn-primary" onClick={handleNextQuestion}>
                    {quizIndex === totalQuestions - 1 ? 'Finish Practice →' : 'Next Question →'}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="quiz-complete-card view-enter">
              <div className="quiz-complete-emoji" aria-hidden="true">
                🌿
              </div>
              <h2>Warmly done! You finished the {moduleData.title} practice</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto' }}>
                You matched {correctCount} of {totalQuestions} on your first try. Every question is
                here to build comfort and understanding, never to test or grade you. Take what
                feels helpful and move at your own pace.
              </p>

              <div className="quiz-complete-actions">
                <button type="button" className="btn btn-secondary" onClick={handleRetakeQuiz}>
                  Retake Practice
                </button>
                <button type="button" className="btn btn-soft" onClick={handleReviewFlashcards}>
                  Review Flashcards
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate(moduleData.nextModuleId)}
                >
                  {moduleData.nextModuleLabel}
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
