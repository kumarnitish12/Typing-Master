import { useState, useEffect, useRef } from 'react'
import Footer from './Footer.jsx'

import './App.css'

function App() {
  const [gameMode, setGameMode] = useState('time')
  const [timeLimit, setTimeLimit] = useState(15)
  const [wordLimit, setWordLimit] = useState(30)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [wordList, setWordList] = useState([])
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const inputRef = useRef(null)
  const [gameId, setGameId] = useState(null)
  const [showShareLink, setShowShareLink] = useState(false)
  const [isMultiplayer, setIsMultiplayer] = useState(false)
  const linkRef = useRef(null)
  
  

  const sampleWords = [
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I',
    'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
    'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
    'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
    'so', 'up', 'out', 'if', 'about', 'out', 'for', 'up', 'in', 'over',
    'again', 'down', 'over', 'under', 'around', 'back', 'on', 'near', 'far', 'away',
    'here', 'there', 'where', 'when', 'why', 'how', 'what', 'which', 'who', 'whom',
    'whose', 'myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'yourselves', 'themselves', 'ourselves',
    'ourselves', 'yourselves', 'themselves', 'ourselves', 'yourselves', 'themselves', 'ourselves', 'yourselves', 'themselves', 'ourselves',
    'yourselves', 'themselves', 'ourselves', 'yourselves', 'themselves', 'ourselves', 'yourselves', 'themselves', 'ourselves', 'yourselves',
    'themselves', 'ourselves', 'yourselves', 'themselves', 'ourselves', 'you',
     ,'banana', 'orange', 'grape', 'mango', 'peach', 'cherry', 'strawberry', 'blueberry', 'raspberry',
    'watermelon', 'pineapple', 'lemon', 'lime', 'kiwi', 'pear', 'plum', 'apricot', 'fig', 'date',
    'melon', 'coconut', 'papaya', 'guava', 'pomegranate', 'avocado', 'carrot', 'potato', 'tomato', 'cucumber',
    'lettuce', 'spinach', 'broccoli', 'cauliflower', 'cabbage', 'onion', 'garlic', 'pepper', 'chili', 'corn',
    'beans', 'peas', 'zucchini', 'squash', 'radish', 'beet', 'turnip', 'pumpkin', 'eggplant', 'celery',
    'parsley', 'basil', 'oregano', 'thyme', 'rosemary', 'dill', 'cilantro', 'ginger', 'turmeric', 'cinnamon',
    'nutmeg', 'clove', 'vanilla', 'chocolate', 'coffee', 'tea', 'milk', 'cheese', 'butter', 'yogurt',
    'cream', 'bread', 'rice', 'pasta', 'noodles', 'flour', 'sugar', 'honey', 'syrup', 'salt',
    'pepper', 'vinegar', 'oil', 'meat', 'chicken', 'beef', 'pork', 'lamb', 'fish', 'shrimp',
    'crab', 'lobster', 'eggs', 'sausage', 'bacon', 'soup', 'salad', 'sandwich', 'burger', 'pizza'
  ]

  useEffect(() => {
    if (isPlaying && gameMode === 'time') {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            setIsPlaying(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [isPlaying, gameMode])

  useEffect(() => {
    // Check if this is a multiplayer game from URL
    const urlParams = new URLSearchParams(window.location.search)
    const challengeId = urlParams.get('challenge')
    if (challengeId) {
      setGameId(challengeId)
      setIsMultiplayer(true)
      // Here you would typically fetch the game settings from your backend
      // For now, we'll set some default values
      setGameMode('time')
      setTimeLimit(30)
    }
  }, [])

  const generateWords = () => {
    const words = []
    const wordCount = gameMode === 'words' ? wordLimit : 100
    for (let i = 0; i < wordCount; i++) {
      words.push(sampleWords[Math.floor(Math.random() * sampleWords.length)])
    }
    setWordList(words)
  }

  const handleStart = () => {
    setIsPlaying(true)
    setTimeLeft(timeLimit)
    setCurrentText('')
    setCurrentWordIndex(0)
    setWpm(0)
    setAccuracy(100)
    generateWords()
    inputRef.current?.focus()
  }

  const handleRestart = () => {
    setIsPlaying(false)
    setTimeLeft(0)
    setCurrentText('')
    setCurrentWordIndex(0)
    setWpm(0)
    setAccuracy(100)
    setWordList([])
  }

  const handleInput = (e) => {
    if (!isPlaying) return
    
    const value = e.target.value
    setCurrentText(value)

    if (value.endsWith(' ')) {
      // Word completed
      const typedWord = value.trim()
      const correctWord = wordList[currentWordIndex]
      
      // Update accuracy
      const isCorrect = typedWord === correctWord
      const newAccuracy = ((currentWordIndex * accuracy + (isCorrect ? 100 : 0)) / (currentWordIndex + 1))
      setAccuracy(Math.round(newAccuracy))

      // Update WPM
      const minutes = (timeLimit - timeLeft) / 60
      const words = currentWordIndex + 1
      setWpm(Math.round(words / minutes))

      // Check if game should end (word limit reached)
      if (gameMode === 'words' && currentWordIndex + 1 >= wordLimit) {
        setIsPlaying(false)
      }

      // Move to next word
      setCurrentWordIndex(prev => prev + 1)
      setCurrentText('')
    }
  }

  const handleChallenge = () => {
    const newGameId = uuidv4()
    setGameId(newGameId)
    setShowShareLink(true)
  }

  const copyToClipboard = () => {
    const link = `${window.location.origin}${window.location.pathname}?challenge=${gameId}`
    navigator.clipboard.writeText(link)
    
    // Visual feedback for copy
    if (linkRef.current) {
      linkRef.current.classList.add('copied')
      setTimeout(() => {
        linkRef.current.classList.remove('copied')
      }, 2000)
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>TypeMaster</h1>
        <button 
          className="challenge-btn"
          onClick={handleChallenge}
        >
          Challenge Friend
        </button>
      </header>

      <main className="game-container">
        {showShareLink && (
          <div className="share-link-container">
            <h3>Share this link with your friend</h3>
            <div className="link-box" ref={linkRef}>
              <input 
                type="text" 
                readOnly 
                value={`${window.location.origin}${window.location.pathname}?challenge=${gameId}`}
              />
              <button onClick={copyToClipboard}>
                Copy Link
              </button>
            </div>
            <button 
              className="close-share"
              onClick={() => setShowShareLink(false)}
            >
              Close
            </button>
          </div>
        )}

        {isMultiplayer && !isPlaying && (
          <div className="multiplayer-waiting">
            <h3>Multiplayer Challenge</h3>
            <p>Waiting for all players to be ready...</p>
          </div>
        )}

        <div className="stats">
          {isPlaying ? (
            <>
              <div className="stat-item">Time: {timeLeft}s</div>
              <div className="stat-item">WPM: {wpm}</div>
              <div className="stat-item">Accuracy: {accuracy}%</div>
            </>
          ) : (
            wpm > 0 && (
              <div className="results">
                <h2>Results</h2>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="label">WPM:</span>
                    <span className="value">{wpm}</span>
                  </div>
                  <div className="stat-item">
                    <span className="label">Accuracy:</span>
                    <span className="value">{accuracy}%</span>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        <div className="game-options">
          <div className="mode-selector">
            <button 
              className={gameMode === 'time' ? 'active' : ''}
              onClick={() => setGameMode('time')}
            >
              Time
            </button>
            <button 
              className={gameMode === 'words' ? 'active' : ''}
              onClick={() => setGameMode('words')}
            >
              Words
            </button>
          </div>

          {gameMode === 'time' && (
            <div className="time-options">
              {[10, 15, 20].map((time) => (
                <button
                  key={time}
                  className={timeLimit === time ? 'active' : ''}
                  onClick={() => setTimeLimit(time)}
                >
                  {time}s
                </button>
              ))}
            </div>
          )}

          {gameMode === 'words' && (
            <div className="word-options">
              {[30, 40, 50].map((words) => (
                <button
                  key={words}
                  className={wordLimit === words ? 'active' : ''}
                  onClick={() => setWordLimit(words)}
                >
                  {words}w
                </button>
              ))}
            </div>
          )}

          <div className="control-buttons">
            <button 
              className="start-btn"
              onClick={handleStart}
              disabled={isPlaying}
            >
              Start
            </button>
            <button 
              className="restart-btn"
              onClick={handleRestart}
            >
              Restart
            </button>
          </div>
        </div>

        <div className="typing-test">
          {isPlaying && (
            <>
              <div className="word-display">
                {wordList.slice(currentWordIndex, currentWordIndex + 15).map((word, index) => (
                  <span 
                    key={index} 
                    className={index === 0 ? 'current-word' : ''}
                  >
                    {word}
                  </span>
                ))}
              </div>
              <input
                ref={inputRef}
                type="text"
                value={currentText}
                onChange={handleInput}
                className="typing-input"
                placeholder="Start typing..."
                autoFocus
              />
            </>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>Practice your typing skills | Created with ❤️</p>
      </footer>
    </div>
  )
}

export default App
