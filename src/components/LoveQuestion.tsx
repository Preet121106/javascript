import React, { useState } from 'react';
import { Heart, Sparkles as SparklesIcon, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FloatingHearts } from './FloatingHearts';
import { Sparkles } from './Sparkles';

export const LoveQuestion: React.FC = () => {
  const [showHeartExplosion, setShowHeartExplosion] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonClicks, setNoButtonClicks] = useState(0);
  const navigate = useNavigate();

  const handleYesClick = () => {
    setShowHeartExplosion(true);
    setTimeout(() => {
      navigate('/verify');
    }, 2000);
  };

  const handleNoClick = () => {
    setNoButtonClicks(prev => prev + 1);
    // Move the "No" button to a random position
    const newX = Math.random() * 300 - 150;
    const newY = Math.random() * 200 - 100;
    setNoButtonPosition({ x: newX, y: newY });
  };

  const getNoButtonText = () => {
    if (noButtonClicks === 0) return "No";
    if (noButtonClicks === 1) return "Are you sure?";
    if (noButtonClicks === 2) return "Really?";
    if (noButtonClicks === 3) return "Think again...";
    if (noButtonClicks === 4) return "Come on...";
    return "You know you do! 💕";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />
      
      {/* Heart Explosion Effect */}
      {showHeartExplosion && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 1000}ms`,
                animationDuration: '2s',
              }}
            >
              <Heart 
                className="text-pink-500 fill-pink-400" 
                size={Math.random() * 30 + 20} 
              />
            </div>
          ))}
        </div>
      )}
      
      <div className="relative z-20 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl max-w-lg w-full text-center relative">
          {/* Decorative hearts around the card */}
          <div className="absolute -top-4 -left-4">
            <Heart className="text-pink-400 fill-pink-300 animate-pulse" size={32} />
          </div>
          <div className="absolute -top-4 -right-4">
            <Heart className="text-red-400 fill-red-300 animate-pulse" size={28} />
          </div>
          <div className="absolute -bottom-4 -left-4">
            <Heart className="text-rose-400 fill-rose-300 animate-pulse" size={24} />
          </div>
          <div className="absolute -bottom-4 -right-4">
            <Heart className="text-pink-400 fill-pink-300 animate-pulse" size={30} />
          </div>

          {/* Main content */}
          <div className="mb-8">
            <div className="relative inline-block mb-6">
              <Heart className="text-pink-500 fill-pink-400 mx-auto animate-bounce" size={80} />
              <div className="absolute -top-2 -right-2">
                <SparklesIcon className="text-yellow-400 animate-spin" size={24} />
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 via-red-500 to-pink-600 bg-clip-text text-transparent mb-6 animate-gradient">
            Do You Love Me?
          </h1>
          
          <p className="text-gray-600 mb-12 text-lg leading-relaxed">
            Before we dive into our beautiful memories together, 
            I need to know... does your heart beat for me the way mine beats for you? 💕
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative">
            {/* Yes Button */}
            <button
              onClick={handleYesClick}
              disabled={showHeartExplosion}
              className={`px-12 py-4 rounded-2xl font-bold text-xl shadow-lg transition-all duration-300 transform ${
                showHeartExplosion
                  ? 'bg-gradient-to-r from-blue-500 to-emerald-500 text-white scale-110 animate-pulse'
                  : 'bg-gradient-to-r from-pink-500 to-red-500 text-white hover:shadow-xl hover:scale-110 hover:from-pink-600 hover:to-red-600'
              }`}
            >
              <span className="flex items-center space-x-2">
                <Heart className={showHeartExplosion ? 'animate-bounce' : 'animate-pulse'} size={24} />
                <span>{showHeartExplosion ? 'Yes, Forever! 💖' : 'Yes! 💕'}</span>
                <Heart className={showHeartExplosion ? 'animate-bounce' : 'animate-pulse'} size={24} />
              </span>
            </button>

            {/* No Button (moves around when clicked) */}
            <button
              onClick={handleNoClick}
              className="px-8 py-4 rounded-2xl font-bold text-lg bg-gray-200 text-gray-600 shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-gray-300 relative"
              style={{
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px) scale(${1 - noButtonClicks * 0.05})`,
                transition: 'all 0.3s ease-out'
              }}
            >
              <span className="flex items-center space-x-2">
                <X size={20} />
                <span>{getNoButtonText()}</span>
              </span>
            </button>
          </div>

          {/* Cute message after clicking "No" multiple times */}
          {noButtonClicks >= 3 && (
            <div className="mt-8 bg-pink-100 border border-pink-200 rounded-xl p-4 text-pink-700 animate-fade-in">
              <p className="text-sm">
                The "No" button is getting smaller because we both know the answer is YES! 😉💕
              </p>
            </div>
          )}

          {/* Success message */}
          {showHeartExplosion && (
            <div className="mt-8 bg-blue-100 border border-blue-200 rounded-xl p-6 text-blue-800 animate-fade-in">
              <p className="text-lg font-semibold">
                I knew it! My heart is so happy! 💖✨
              </p>
              <p className="text-sm mt-2">
                Taking you to our love story...
              </p>
            </div>
          )}

          <p className="text-xs text-gray-500 mt-8">
            Made with endless love for our special anniversary 💕
          </p>
        </div>
      </div>
    </div>
  );
};