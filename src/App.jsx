import { useState } from 'react';
import './App.css';

const cards = [
  {
    question: 'A college love triangle where “pyaar dosti hai.”',
    answer: 'Kuch Kuch Hota Hai',
    difficulty: 'Easy',
  },
  {
    question: 'A strict father, mustard fields, and an iconic train scene.',
    answer: 'Dilwale Dulhania Le Jayenge',
    difficulty: 'Easy',
  },
  {
    question: 'Three friends, a road trip through Spain, and lots of self-discovery.',
    answer: 'Zindagi Na Milegi Dobara',
    difficulty: 'Easy',
  },
  {
    question: 'A wrestler trains his daughters to become world-class champions.',
    answer: 'Dangal',
    difficulty: 'Easy',
  },
  {
    question: 'A quiet boy meets a talkative girl, and a train journey changes everything.',
    answer: 'Jab We Met',
    difficulty: 'Medium',
  },
  {
    question: 'A man with short-term memory loss uses tattoos and photos to find revenge.',
    answer: 'Ghajini',
    difficulty: 'Medium',
  },
  {
    question: 'An alien lands on Earth and questions religion, society, and human behavior.',
    answer: 'PK',
    difficulty: 'Medium',
  },
  {
    question: 'A young girl secretly follows her dream of becoming a singer.',
    answer: 'Secret Superstar',
    difficulty: 'Medium',
  },
  {
    question: 'A student competition, designer outfits, drama, and full Karan Johar energy.',
    answer: 'Student of the Year',
    difficulty: 'Easy',
  },
  {
    question: 'A man helps a young mute girl return home across the border.',
    answer: 'Bajrangi Bhaijaan',
    difficulty: 'Hard',
  },
];

function normalizeAnswer(text) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function App() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState('');

  const currentCard = cards[currentCardIndex];
  const isFirstCard = currentCardIndex === 0;
  const isLastCard = currentCardIndex === cards.length - 1;

  function handleFlip() {
    setIsFlipped(!isFlipped);
  }

  function handleGuessChange(event) {
    setGuess(event.target.value);
  }

  function handleSubmitGuess(event) {
    event.preventDefault();

    if (guess.trim() === '') {
      setFeedback('Type a guess first 🎬');
      return;
    }

    if (normalizeAnswer(guess) === normalizeAnswer(currentCard.answer)) {
      setFeedback('Correct! You know your Bollywood movies 🎉');
    } else {
      setFeedback('Not quite — try again before flipping the card 🍿');
    }
  }

  function resetCardState() {
    setIsFlipped(false);
    setGuess('');
    setFeedback('');
  }

  function goToNextCard() {
    if (!isLastCard) {
      setCurrentCardIndex(currentCardIndex + 1);
      resetCardState();
    }
  }

  function goToPreviousCard() {
    if (!isFirstCard) {
      setCurrentCardIndex(currentCardIndex - 1);
      resetCardState();
    }
  }

  return (
    <div className="app">
      <section className="hero">
        <p className="eyebrow">Guess the Bollywood movie</p>
        <h1>Bollywood Flashback</h1>
        <p className="description">
          Test your Bollywood knowledge by guessing the movie from clues,
          iconic moments, and dramatic plot hints.
        </p>
        <p className="card-count">
          Number of cards: {cards.length} | Card {currentCardIndex + 1} of {cards.length}
        </p>
      </section>

      <section className="flashcard-section">
        <div
          className={`flashcard ${isFlipped ? 'flipped' : ''} ${currentCard.difficulty.toLowerCase()}`}
          onClick={handleFlip}
        >
          <p className="difficulty">{currentCard.difficulty}</p>
          <p className="card-label">{isFlipped ? 'Movie Answer' : 'Movie Clue'}</p>
          <h2>{isFlipped ? currentCard.answer : currentCard.question}</h2>
          <p className="tap-hint">Click card to flip</p>
        </div>

        <form className="guess-form" onSubmit={handleSubmitGuess}>
          <label htmlFor="guess-input">Your movie guess:</label>
          <div className="guess-row">
            <input
              id="guess-input"
              type="text"
              value={guess}
              onChange={handleGuessChange}
              placeholder="Type the Bollywood movie name..."
            />
            <button type="submit" className="submit-button">
              Submit Guess
            </button>
          </div>
        </form>

        {feedback && (
          <p
            className={`feedback ${
              feedback.startsWith('Correct') ? 'correct' : 'incorrect'
            }`}
          >
            {feedback}
          </p>
        )}

        <div className="navigation-buttons">
          <button
            className="nav-button"
            onClick={goToPreviousCard}
            disabled={isFirstCard}
          >
            Back
          </button>

          <button
            className="nav-button"
            onClick={goToNextCard}
            disabled={isLastCard}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;