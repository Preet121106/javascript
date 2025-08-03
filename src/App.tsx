import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Heart, Calendar, MapPin, Gift, Star, Frame  } from 'lucide-react';
import { FloatingHearts } from './components/FloatingHearts';
import { AnimatedCounter } from './components/AnimatedCounter';
import { TypewriterText } from './components/TypewriterText';
import { MemoryCard } from './components/MemoryCard';
import { Sparkles } from './components/Sparkles';
import { NameVerification } from './components/NameVerification';
import { QuestionsPage } from './components/QuestionsPage';
import { LoveQuestion } from './components/LoveQuestion';
import { MusicProvider } from './components/MusicContext';
import { AudioPlayer } from './components/AudioPlayer';
import { useMusic } from './components/MusicContext';
import { Balloons } from "@/components/ui/balloons";
import { useRef } from "react";
import confetti from 'canvas-confetti';





const AppContent: React.FC = () => {
  const { isPlaying } = useMusic();

  return (
    <>
      <AudioPlayer shouldPlay={isPlaying} />
        
      <Routes>
        <Route path="/" element={<Navigate to="/love-question" replace />} />
        <Route path="/love-question" element={<LoveQuestion />} />
        <Route path="/verify" element={<NameVerification />} />
        <Route path="/questions" element={<QuestionsPage />} />
        <Route path="/anniversary" element={<AnniversaryPage />} />
      </Routes>
    </>
  );
};

const AnniversaryPage: React.FC = () => {
      const balloonsRef = useRef<{ launchAnimation: () => void } | null>(null);

const handleLaunch = () => {
  // Trigger balloon animation
  if (balloonsRef.current) {
    balloonsRef.current.launchAnimation();
  }

  // Trigger confetti burst
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff69b4', '#ffa500', '#ff6ec7', '#ffb6c1'],
  });
};

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const memories = [
    {
      year: 2022,
      title: "The Beginning",
      description: "When our eyes first met and everything changed. The butterflies, the nervous laughter, and that magical feeling that was something special.",
      icon: <Heart className="text-pink-500" size={24} />,
      color: "bg-gradient-to-br from-pink-400 to-pink-600",
    },
    {
      year: 2023,
      title: "Growing Together",
      description: "Learning each other's quirks, sharing dreams, and building our little world together. Every day brought new reasons to smile.",
      icon: <Star className="text-yellow-500" size={24} />,
      color: "bg-gradient-to-br from-orange-400 to-orange-600",
    },
    {
      year: 2024,
      title: "Unforgettable Memories",
      description: "The most intimate and memorable year.The year that got us close to each other and break the boundary and finally became a part of family",
      icon: <MapPin className="text-blue-500" size={24} />,
      color: "bg-gradient-to-br from-blue-400 to-blue-600",
    },
    {
      year: 2025,
      title: "Forever & Always",
      description: "Here we are, stronger than ever. Four years of love, laughter and stepping to our 5th year. and with activating our long distance relationship we can cross every boundary holding hands.",
      icon: <Gift className="text-purple-500" size={24} />,
      color: "bg-gradient-to-br from-purple-400 to-purple-600",
    }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-pink-100 relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />
      
      {/* Hero Section */}
      <section className="relative z-20 min-h-screen flex items-center justify-center px-4">
        <div className={`text-center transition-all duration-2000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8 animate-pulse">
            <Heart className="mx-auto text-pink-500 fill-pink-400" size={80} />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-600 via-orange-500 to-pink-600 bg-clip-text text-transparent mb-6">
            4 Years
          </h1>
          
          <div className="text-2xl md:text-4xl text-gray-700 mb-8">
            <TypewriterText 
              text="Of endless love, laughter, and beautiful memories together ✨" 
              speed={80}
              delay={1000}
              className="font-medium"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-lg md:text-xl text-gray-600 mb-12">
            <div className="flex items-center space-x-2 bg-white bg-opacity-70 px-4 py-2 rounded-full shadow-lg">
              <Calendar className="text-pink-500" size={20} />
              <span>
                <AnimatedCounter target={1096} duration={3000} suffix=" days" />
              </span>
            </div>
            <div className="flex items-center space-x-2 bg-white bg-opacity-70 px-4 py-2 rounded-full shadow-lg">
              <Heart className="text-red-500" size={20} />
              <span>
                <AnimatedCounter target={26304} duration={3000} suffix=" hours" />
              </span>
            </div>
            <div className="flex items-center space-x-2 bg-white bg-opacity-70 px-4 py-2 rounded-full shadow-lg">
              <Frame className="text-orange-500" size={20} />
              <span>
                <AnimatedCounter target={1035} duration={3000} suffix=" pictures" />
              </span>
            </div>
          </div>

          {/* <button className="group bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-4 rounded-full text-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <span className="flex items-center space-x-2">
              <span>Celebrate Our Love</span>
              <Heart className="group-hover:animate-bounce" size={20} />
            </span>
          </button> */}
          <div className="flex flex-col items-center justify-center gap-4 p-4">
  <button
    onClick={handleLaunch}
    className="group bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-4 rounded-full text-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
  >
    <span className="flex items-center space-x-2">
      <span>Celebrate Our Love</span>
      <Heart className="group-hover:animate-bounce" size={20} />
    </span>
  </button>

  <Balloons ref={balloonsRef} type="default" />
</div>

        </div>
      </section>

      {/* Memory Timeline */}
      <section className="relative z-20 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
            Our Beautiful Journey
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {memories.map((memory, index) => (
              <div
                key={memory.year}
                className={`transition-all duration-1000 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 200 + 2000}ms` }}
              >
                <MemoryCard {...memory} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Love Message */}
      <section className="relative z-20 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-12 shadow-xl">
            <div className="flex justify-center mb-8">
              <div className="flex space-x-2">
                {[...Array(5)].map((_, i) => (
                  <Heart
                    key={i}
                    className="text-pink-500 fill-pink-400 animate-pulse"
                    size={32}
                    style={{ animationDelay: `${i * 200}ms` }}
                  />
                ))}
              </div>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              To My Forever Love
            </h3>
            
            <div className="text-lg md:text-xl text-gray-700 leading-relaxed space-y-4">
              <p>
                Four years ago, you stepped into my world—and from that moment on, nothing was ever the same.
You brought light where there was shadow, turned simple days into cherished memories, and filled my heart with a kind of love I never knew existed.
Every sunrise feels warmer with you beside me, every smile carries more depth, and every second spent together feels like a beautiful eternity.
              </p>
              <p>
                Through all the seasons of our love — the fluttering spring butterflies,
the wild, sun-drenched summer adventures,
the golden warmth of autumn’s embrace,
and the soft, quiet magic of winter cuddles —
you have been my constant.
My safe place.
My heart’s forever home.
              </p>
              <p className="font-semibold text-pink-600">
                Here's to forever more anniversaries, infinite love, 
                and a lifetime of beautiful tomorrows together. ❤️
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 py-8 text-center">
        <p className="text-gray-600">
          Made with 💖 from your baby
        </p>
      </footer>
    </div>
  );
};
function App() {
  return (
    <MusicProvider>
      <Router>
        <AppContent />
      </Router>
    </MusicProvider>
  );
}
export default App;