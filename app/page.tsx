'use client'

import { useEffect } from 'react'

export default function CelebratePage() {
  useEffect(() => {
    // Auto-trigger confetti on page load
    celebrate()
  }, [])

  const celebrate = () => {
    // Dynamically import confetti to avoid SSR issues
    import('canvas-confetti').then((confetti) => {
      // Full screen confetti burst
      confetti.default({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
      })

      // Cannon effect from corners for 5 seconds
      const duration = 5 * 1000
      const animationEnd = Date.now() + duration
      const defaults = {
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        zIndex: 0,
      }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)
        confetti.default({
          ...defaults,
          particleCount,
          origin: {
            x: randomInRange(0.1, 0.3),
            y: Math.random() - 0.2,
          },
        })
        confetti.default({
          ...defaults,
          particleCount,
          origin: {
            x: randomInRange(0.7, 0.9),
            y: Math.random() - 0.2,
          },
        })
      }, 250)
    })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#ff9a9e] via-[#fad0c4] to-[#ffd1ff] bg-[400%_400%] animate-gradient-bg">
      {/* Main Card */}
      <div className="relative z-10 flex justify-center items-center min-h-screen px-5">
        <div className="bg-white/90 backdrop-blur-sm p-12 md:p-16 rounded-3xl shadow-2xl max-w-xl border-4 border-pink-300 text-center">
          {/* Emoji Header */}
          <div className="text-6xl md:text-7xl mb-4 animate-emoji-pop block">🥳🎂🎁🎈</div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-2 drop-shadow-sm">
            Happy Birthday!
          </h1>

          {/* Age Display */}
          <div className="text-8xl md:text-9xl font-black text-pink-500 my-2 drop-shadow-xl" style={{ textShadow: '4px 4px 0px white, 6px 6px 0px rgba(0,0,0,0.1)' }}>
            17
          </div>

          {/* Sparkles around age */}
          <div className="text-4xl mb-6 flex justify-center gap-4">
            <span>✨</span>
            <span>✨</span>
          </div>

          {/* Wishes */}
          <p className="text-2xl md:text-3xl text-purple-900 leading-relaxed mb-8 font-medium">
            Sweet Seventeen-kulle enter aagura ennoda anbu sister-kku manamaarntha piranthanaal vazhthukkal! 🥰💖
            <br />
            <br />
            Intha varusham unakku romba special-ah amayum! 🌟🚀
          </p>

          {/* Highlighted Text */}
          <div className="inline-block bg-gradient-to-r from-pink-500 via-cyan-300 to-pink-500 bg-[200%_auto] text-white px-8 py-4 rounded-full text-3xl md:text-4xl font-bold mb-8 shadow-lg animate-shine">
            HBD Kerla ponney👸✨
          </div>

          {/* Button */}
          <button
            onClick={celebrate}
            className="bg-pink-500 hover:bg-pink-600 text-white border-none py-5 px-12 rounded-full text-xl md:text-2xl font-bold cursor-pointer shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center gap-3 mx-auto"
          >
            <span>Click for Surprise!</span>
            <span>🎉✨</span>
          </button>
        </div>
      </div>
    </div>
  )
}
