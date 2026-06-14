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

function App() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentCardIndex];

  function handleFlip() {
    setIsFlipped(!isFlipped);
  }

  function getRandomCard() {
    let randomIndex = Math.floor(Math.random() * cards.length);

    while (randomIndex === currentCardIndex && cards.length > 1) {
      randomIndex = Math.floor(Math.random() * cards.length);
    }

    setCurrentCardIndex(randomIndex);
    setIsFlipped(false);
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
        <p className="card-count">Number of cards: {cards.length}</p>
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

        <button className="next-button" onClick={getRandomCard}>
          Next Movie
        </button>
      </section>
    </div>
  );
}

export default App;