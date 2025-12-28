
import React, { useState, useEffect } from 'react';
import FloatingIcons from './FloatingIcons';
import MemorySection from './MemorySection';
import { INITIAL_CONFIG } from './constants';

const App: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [daysCount, setDaysCount] = useState(0);
  const [showCopySuccess, setShowCopySuccess] = useState(false);

  useEffect(() => {
    const start = new Date(INITIAL_CONFIG.firstMeetingDate);
    const today = new Date();
    const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    setDaysCount(diff);
  }, []);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowCopySuccess(true);
    setTimeout(() => setShowCopySuccess(false), 3000);
  };

  if (!isOpened) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-rose-100 overflow-hidden relative">
        <FloatingIcons />
        <div className="text-center z-10 px-4">
          <div className="mb-8 animate-bounce">
            <i className="fas fa-envelope-open-text text-8xl text-rose-500"></i>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            嘿，{INITIAL_CONFIG.friendName}
          </h1>
          <p className="text-xl text-gray-600 mb-10">有一封专属于你的信件待查收</p>
          <button 
            onClick={() => setIsOpened(true)}
            className="bg-rose-500 hover:bg-rose-600 text-white text-xl font-bold px-12 py-5 rounded-full shadow-2xl transition-all transform hover:scale-105 active:scale-95"
          >
            开启回忆之旅
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pink-50 selection:bg-pink-200">
      <FloatingIcons />
      
      {/* Hero Section */}
      <header className="h-screen flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
        <div className="z-10 animate-fadeIn">
          <h2 className="text-pink-500 font-handwriting text-4xl md:text-6xl mb-4">Happy Birthday</h2>
          <h1 className="text-5xl md:text-8xl font-bold text-gray-800 mb-8 drop-shadow-md">
            {INITIAL_CONFIG.friendName}
          </h1>
          <div className="glass px-8 py-4 rounded-full inline-flex items-center gap-4 shadow-sm border border-pink-100">
            <span className="text-pink-600 font-bold text-lg">相识第 {daysCount} 天</span>
            <span className="h-4 w-[1px] bg-pink-200"></span>
            <span className="text-gray-500">{INITIAL_CONFIG.birthdayDate}</span>
          </div>
        </div>
        <div className="absolute bottom-10 animate-bounce text-pink-400">
          <i className="fas fa-chevron-down text-3xl"></i>
        </div>
      </header>

      {/* Main Message */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center relative z-10">
        <div className="mb-12">
          <i className="fas fa-quote-left text-4xl text-pink-200"></i>
        </div>
        <p className="text-2xl md:text-3xl leading-relaxed font-light text-gray-700 italic">
          {INITIAL_CONFIG.mainMessage}
        </p>
        <div className="mt-12 flex justify-end">
          <div className="text-right">
            <p className="text-gray-400">爱你的</p>
            <p className="text-2xl font-bold text-pink-600">{INITIAL_CONFIG.yourName}</p>
          </div>
        </div>
      </section>

      {/* Memories Section */}
      <MemorySection memories={INITIAL_CONFIG.memories} />

      {/* Footer / Interaction */}
      <footer className="py-20 text-center relative z-10 px-4 bg-white/30">
        <h3 className="text-3xl font-bold text-gray-800 mb-8">愿你新的一岁</h3>
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {['平安喜乐', '万事顺意', '眼里有光', '笑口常开'].map(wish => (
            <span key={wish} className="px-6 py-3 bg-white shadow-md rounded-xl text-pink-600 font-bold hover:bg-pink-500 hover:text-white transition-colors cursor-default">
              {wish}
            </span>
          ))}
        </div>
        
        <div className="mb-12 space-y-6">
          <div className="relative inline-block">
            <button 
              onClick={handleShare}
              className="bg-white border-2 border-pink-200 text-pink-500 px-6 py-3 rounded-full font-bold hover:bg-pink-50 transition-all flex items-center gap-2 mx-auto"
            >
              <i className="fas fa-share-alt"></i> 分享给 TA
            </button>
            {showCopySuccess && (
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1 rounded animate-bounce">
                链接已复制！
              </div>
            )}
          </div>
          
          <p className="text-gray-400">见证你们的珍贵友谊</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-pink-300 hover:text-pink-500 font-semibold"
          >
            回看顶部 <i className="fas fa-arrow-up ml-1"></i>
          </button>
        </div>
      </footer>

      {/* Music Toggle */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-12 h-12 rounded-full glass flex items-center justify-center text-pink-500 shadow-lg hover:scale-110 transition-transform">
          <i className="fas fa-music"></i>
        </button>
      </div>
    </div>
  );
};

export default App;
