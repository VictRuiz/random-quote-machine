import React, { useState, useEffect } from "react";
import "./App.css";

const quotes = [
  { text: "Life isn’t about getting and having, it’s about giving and being.", author: "Kevin Kruse" },
  { text: "Whatever the mind of man can conceive and believe, it can achieve.", author: "Napoleon Hill" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "Two roads diverged in a wood, and I—I took the one less traveled by.", author: "Robert Frost" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
  { text: "I attribute my success to this: I never gave or took any excuse.", author: "Florence Nightingale" }
];

function App() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    setQuoteIndex(Math.floor(Math.random() * quotes.length));
  }, []);

  const newQuote = () => {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === quoteIndex);
    setQuoteIndex(newIndex);
  };

  const currentQuote = quotes[quoteIndex];
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `"${currentQuote.text}" - ${currentQuote.author}`
  )}`;

  return (
    <div className="app-container">
      <div id="quote-box">
        <p id="text">"{currentQuote.text}"</p>
        <p id="author">- {currentQuote.author}</p>
        <div className="buttons">
          <a
            id="tweet-quote"
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tweet
          </a>
          <button id="new-quote" onClick={newQuote}>
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
