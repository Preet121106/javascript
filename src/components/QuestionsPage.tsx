import React, { useState } from 'react';
import { Heart, ArrowRight, ArrowLeft, MessageCircle, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FloatingHearts } from './FloatingHearts';
import { Sparkles } from './Sparkles';

interface Question {
  id: number;
  question: string;
  myAnswer: string;
}

export const QuestionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showMyAnswer, setShowMyAnswer] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "What was the first thing you noticed about me after we got together?",
      myAnswer: "The first thing i noticed about you was your hairstyle and your eyes and because you were such a cutiepie ✨"
    },
    {
      id: 2,
      question: "What's your favorite memory of us together?",
      myAnswer: "The magical feeling of us kissing together for the first time, when i was leaning on your chest, the first time when we got intimate and the firat time when we shared a deeeeppppp kiss 🌟"
    },
    {
      id: 3,
      question: "What do you love most about our relationship?",
      myAnswer: "The way you are committed and loyal and not even the slightest distractions can harm you and how much i feel safe when i hear your heartbeat 💖"
    },
    {
      id: 4,
      question: "What's something I do that always makes you smile?",
      myAnswer: "When you tell your long stories about anything and I just stare at your lips hoping to get some kisses and then start to tease you and the way you blush makes me smile from inside 💖"
    },
    {
      id: 5,
      question: "What do you see in our future together?",
      myAnswer: "A day when i get up next to you when you are peacefully sleeping after last night's pleasure and then u hug me and say to me to sleep with you for a little bit and then our little one comes from his room and wakes us up on a rainy sunday morning 👫"
    },
        {
      id: 6,
      question: "What do you feel when you are with me?",
      myAnswer: "When i'm with you i feel like i'm blessed with such a wife who is like my second mom 😏 and the way i feel safe and warmth from you is something i can't get from any other woman in my life 💖"
    }
  ];

  const handleSubmit = () => {
    if (userAnswer.trim()) {
      setHasSubmitted(true);
      setTimeout(() => {
        setShowMyAnswer(true);
      }, 500);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setUserAnswer('');
      setShowMyAnswer(false);
      setHasSubmitted(false);
    } else {
      navigate('/anniversary');
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setUserAnswer('');
      setShowMyAnswer(false);
      setHasSubmitted(false);
    }
  };

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />
      
      <div className="relative z-20 min-h-screen flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mb-4">
              <MessageCircle className="mx-auto text-pink-500 fill-pink-100" size={60} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Let's Talk About Us 💕
            </h1>
            <p className="text-gray-600">
              Venus {currentQuestion + 1} of {questions.length}
            </p>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-pink-100 via-orange-100 to-yellow-100 p-8">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
                {currentQ.question}
              </h2>

              {!hasSubmitted ? (
                <div className="space-y-4">
                  <textarea
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Share your thoughts, my love..."
                    className="w-full p-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none resize-none h-32 text-gray-700 bg-white shadow-sm"
                    rows={4}
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={!userAnswer.trim()}
                    className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                      userAnswer.trim()
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Send size={20} />
                    <span>Submit Answer</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-2 font-medium">Your answer:</p>
                    <p className="text-gray-800">{userAnswer}</p>
                  </div>

                  {showMyAnswer && (
                    <div className="bg-gradient-to-r from-pink-200 to-rose-200 rounded-2xl p-6 shadow-sm animate-fade-in">
                      <p className="text-sm text-pink-800 mb-2 font-medium italic">My heart says:</p>
                      <p className="text-pink-900 font-medium text-lg leading-relaxed">
                        {currentQ.myAnswer}
                      </p>
                    </div>
                  )}

                  {showMyAnswer && (
                    <button
                      onClick={handleNext}
                      className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <span>
                        {currentQuestion === questions.length - 1 ? 'Celebrate Our Love' : 'Next Question'}
                      </span>
                      <ArrowRight size={20} />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="w-full bg-pink-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-pink-500 to-rose-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                currentQuestion === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-pink-600 hover:bg-pink-50 hover:scale-105'
              }`}
            >
              <ArrowLeft size={20} />
              <span>Previous</span>
            </button>

            <div className="flex space-x-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentQuestion
                      ? 'bg-pink-500 scale-125'
                      : index < currentQuestion
                      ? 'bg-pink-300'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            <div className="w-24"></div> {/* Spacer for balance */}
          </div>

          {/* Sweet Message */}
          <div className="text-center mt-8">
            <p className="text-gray-600 text-sm flex items-center justify-center space-x-1">
              <Heart className="text-pink-500 fill-pink-400" size={16} />
              <span>Every answer comes straight from my heart</span>
              <Heart className="text-pink-500 fill-pink-400" size={16} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};