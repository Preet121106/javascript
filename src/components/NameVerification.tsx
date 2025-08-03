import React, { useState } from 'react';
import { Heart, Lock, Key } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FloatingHearts } from './FloatingHearts';
import { Sparkles } from './Sparkles';
import { useMusic } from './MusicContext';

export const NameVerification: React.FC = () => {
  const [name, setName] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  const { startMusic } = useMusic();

  // You can customize these correct names
  const correctNames = ['mommy', 'Mommy'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const inputName = name.toLowerCase().trim();
    if (correctNames.includes(inputName)) {
      // Success animation then redirect
      setIsSuccess(true);
      startMusic(); // Start the romantic music! 🎵
      setTimeout(() => {
        navigate('/questions');
      }, 1500);
    } else {
      setIsShaking(true);
      setAttempts(attempts + 1);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const getHint = () => {
    if (attempts >= 2) {
      return "Hint: The name that makes my heart skip a beat ❤️";
    }
    if (attempts >= 1) {
      return "Try again, my love! Think of what I call you... 💕";
    }
    return "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />
      
      <div className="relative z-20 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl max-w-md w-full text-center">
          <div className="mb-8">
            <div className="relative inline-block">
              <Lock className="text-pink-500 mx-auto animate-pulse" size={60} />
              <div className="absolute -top-2 -right-2">
                <Heart className="text-red-500 fill-red-400 animate-bounce" size={24} />
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-4">
            Who's My Forever Love?
          </h1>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            This special anniversary page is just for you, my darling. 
            Enter your nick name😏🌚 that i want to call you the most to unlock our beautiful memories together! 💖
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your nickname..."
                className={`w-full px-6 py-4 rounded-2xl border-2 text-center text-lg font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-200 ${
                  isShaking 
                    ? 'border-red-400 bg-red-50 animate-shake' 
                    : isSuccess
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-pink-200 bg-pink-50 focus:border-pink-400'
                }`}
                required
                disabled={isSuccess}
              />
              <Key className="absolute right-4 top-1/2 transform -translate-y-1/2 text-pink-400" size={20} />
            </div>

            {getHint() && (
              <div className="bg-pink-100 border border-pink-200 rounded-xl p-4 text-pink-700 text-sm animate-fade-in">
                {getHint()}
              </div>
            )}

            <button
              type="submit"
              disabled={isSuccess}
              className={`w-full py-4 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 transform ${
                isSuccess
                  ? 'bg-gradient-to-r from-blue-500 to-emerald-500 text-white scale-105'
                  : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-xl hover:scale-105'
              }`}
            >
              <span className="flex items-center justify-center space-x-2">
                <span>{isSuccess ? 'Welcome, My Love! 🎵' : 'Unlock Our Love Story'}</span>
                <Heart className={isSuccess ? 'animate-bounce' : 'animate-pulse'} size={20} />
              </span>
            </button>
          </form>

          <div className="mt-8 flex justify-center space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i < attempts ? 'bg-pink-400' : 'bg-pink-200'
                }`}
              />
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-4">
            Made with endless love for our 4th anniversary 💕
          </p>
        </div>
      </div>
    </div>
  );
};