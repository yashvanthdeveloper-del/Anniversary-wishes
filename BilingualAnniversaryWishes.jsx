import React, { useState, useEffect } from 'react';
import { Heart, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function AnniversaryWishes() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [animatedHearts, setAnimatedHearts] = useState([]);
  const [isEnglish, setIsEnglish] = useState(true);
  const [displayedText, setDisplayedText] = useState('');
  const [currentWishIndex, setCurrentWishIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  // Sample images - replace with your actual images
  const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop', caption: 'Our Journey Together' },
    { id: 2, url: 'https://images.unsplash.com/photo-1606216174052-933bada3e7b5?w=800&h=600&fit=crop', caption: 'Love & Laughter' },
    { id: 3, url: 'https://images.unsplash.com/photo-1529634601066-cf0d3a25a77b?w=800&h=600&fit=crop', caption: 'Forever & Always' },
  ];

  const wishesEnglish = [
    {
      id: 1,
      text: "Happy Wedding Anniversary to my dearest Mom and Dad! ❤️💍\n\nToday is not just a celebration of another year together, but a celebration of the beautiful love, trust, patience, and understanding you have shared through all these years. You both have stood by each other through every happiness and every difficult moment, always choosing each other and keeping our family together with so much love. 🥹❤️\n\nI feel truly blessed to grow up watching a love like yours. You have taught me that true love is not only about beautiful moments, but also about being there for each other, understanding each other, forgiving, supporting, and growing together. Thank you for being my biggest inspiration and for making our home filled with warmth, care, and happiness. 🫶✨\n\nMay you both always walk hand in hand, with smiles on your faces and love in your hearts. May God bless you with many more years of togetherness, good health, peace, laughter, and countless beautiful memories. ❤️🙏\n\nHappy Anniversary, Mom & Dad! You are and will always be two of the most precious people in my life. I love you both more than words can ever express. ❤️🥰💐",
      author: "Your Loving Child"
    }
  ];

  const wishesTamil = [
    {
      id: 1,
      text: "எனது அன்பிற்குரிய அம்மா மற்றும் அப்பாவிற்கு இனிய திருமண நாள் வாழ்த்துகள்! ❤️💍\n\nஇன்று நாம் கொண்டாடுவது வெறும் ஒரு வருடத்தைக் கடந்து வந்ததை மட்டுமல்ல; மாறாக, இத்தனை ஆண்டுகளாக நீங்கள் பகிர்ந்து கொண்ட அழகான அன்பு, நம்பிக்கை, பொறுமை மற்றும் பரஸ்பர புரிதல் ஆகியவற்றையும் தான். மகிழ்ச்சியான தருணங்கள் மட்டுமின்றி, கடினமான சூழல்களிலும் நீங்கள் ஒருவருக்கொருவர் உறுதுணையாக நின்று, எப்போதும் ஒருவரையொருவர் தேர்ந்தெடுத்து, மிகுந்த அன்புடன் நம் குடும்பத்தை ஒன்றிணைத்து வைத்திருக்கிறீர்கள். 🥹❤️\n\nஉங்களைப் போன்ற ஒரு அன்பைப் பார்த்து வளர்ந்ததை நான் பெரும் பாக்கியமாகக் கருதுகிறேன். உண்மையான அன்பு என்பது அழகான தருணங்களை மட்டும் கொண்டதல்ல; அது ஒருவருக்கொருவர் துணையாக இருத்தல், புரிந்து கொள்ளுதல், மன்னித்து ஏற்றுக் கொள்ளுதல், ஆதரவளித்தல் மற்றும் இணைந்து வளர்வது என்பதையும் நீங்கள் எனக்குக் கற்றுக்கொடுத்தீர்கள். எனது மிகப்பெரிய உத்வேகமாக இருப்பதற்கும், நம் இல்லத்தை அன்பு, அக்கறை மற்றும் மகிழ்ச்சியால் நிரப்புவதற்கும் உங்களுக்கு நன்றி. 🫶✨\n\nமுகத்தில் புன்னகையுடனும் இதயத்தில் அன்பிடனும் நீங்கள் இருவரும் எப்போதும் கைகோர்த்துப் பயணிக்க வேண்டும். இறைவன் உங்களுக்கு இன்னும் பல ஆண்டுகள் இணைந்திருக்கும் பாக்கியத்தையும், நல்ல ஆரோக்கியம், அமைதி, மகிழ்ச்சி மற்றும் எண்ணற்ற அழகான நினைவுகளையும் அருளட்டும். ❤️🙏\n\nதிருமண நாள் வாழ்த்துகள் அம்மா மற்றும் அப்பா! என் வாழ்வில் மிக முக்கியமான மற்றும் விலைமதிப்பற்ற இருவர் நீங்கள்தான்; என்றும் அப்படித்தான் இருப்பீர்கள். வார்த்தைகளால் விவரிக்க முடியாத அளவிற்கு உங்கள் இருவர் மீதும் நான் மிகுந்த அன்பு வைத்திருக்கிறேன். ❤️🥰💐",
      author: "உங்களின் அன்புக்குரிய பிள்ளை"
    }
  ];

  const wishes = isEnglish ? wishesEnglish : wishesTamil;

  // Typewriter Effect
  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    
    const fullText = wishes[currentWishIndex]?.text || '';
    let currentIndex = 0;

    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 15); // Adjust speed here (smaller = faster)

    return () => clearInterval(typingInterval);
  }, [isEnglish, currentWishIndex, wishes]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    const createHearts = () => {
      const hearts = Array.from({ length: 5 }).map((_, i) => ({
        id: Math.random(),
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
      }));
      setAnimatedHearts(hearts);
      setTimeout(() => setAnimatedHearts([]), 3000);
    };

    const heartInterval = setInterval(createHearts, 2000);
    createHearts();
    return () => clearInterval(heartInterval);
  }, []);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50 overflow-hidden">
      {/* Animated background hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {animatedHearts.map(heart => (
          <div
            key={heart.id}
            className="absolute animate-pulse"
            style={{
              left: `${heart.left}%`,
              bottom: '-20px',
              animation: `floatUp 3s ease-in forwards`,
              animationDelay: `${heart.delay}s`,
            }}
          >
            <Heart className="w-8 h-8 text-rose-300 fill-rose-300" />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes floatUp {
          0% {
            opacity: 1;
            transform: translateY(0px) translateX(0px);
          }
          100% {
            opacity: 0;
            transform: translateY(-100vh) translateX(20px);
          }
        }
        @keyframes shimmer {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .shimmer { animation: shimmer 3s infinite; }
      `}</style>

      {/* Hero Section */}
      <div className="relative pt-12 pb-16 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 flex justify-center">
            <Sparkles className="w-10 h-10 text-rose-400 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 mb-4 leading-tight">
            Happy Anniversary
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-700 font-light mb-6">
            A celebration of love, commitment, and beautiful memories
          </p>
          
          <div className="flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <Heart key={i} className="w-6 h-6 text-rose-400 fill-rose-400 animate-pulse" 
                style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Main Image */}
          <div className="relative h-96 sm:h-[500px] md:h-[600px] overflow-hidden">
            {images.map((image, index) => (
              <img
                key={image.id}
                src={image.url}
                alt={image.caption}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            
            {/* Caption */}
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-2xl sm:text-3xl font-serif font-bold drop-shadow-lg">
                {images[currentImageIndex].caption}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-200"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 text-rose-500" />
          </button>
          
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-200"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 text-rose-500" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentImageIndex
                    ? 'bg-white w-8 h-2'
                    : 'bg-white/50 w-2 h-2 hover:bg-white/75'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Wishes Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-800">
            Heartfelt Wishes
          </h2>
          
          {/* Language Toggle Button */}
          <div className="flex gap-2 bg-white rounded-full p-1 shadow-lg border border-rose-200">
            <button
              onClick={() => setIsEnglish(true)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                isEnglish
                  ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setIsEnglish(false)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                !isEnglish
                  ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Tamil
            </button>
          </div>
        </div>

        <div className="h-1 w-24 bg-gradient-to-r from-rose-400 to-purple-400 mx-auto mb-12" />

        {/* Typewriter Text Display */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 border border-rose-100 min-h-96">
          <div className="flex gap-2 mb-6">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className="w-6 h-6 text-rose-300 fill-rose-300 animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>

          <p className="text-gray-700 text-lg sm:text-xl font-light leading-relaxed whitespace-pre-wrap mb-8 min-h-64 italic">
            {displayedText}
            {isTyping && (
              <span className="inline-block w-0.5 h-6 bg-rose-400 ml-1 animate-pulse" />
            )}
          </p>

          <p className="text-rose-500 font-semibold text-base">
            — {wishes[currentWishIndex]?.author}
          </p>
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {wishes.map((wish, index) => (
            <button
              key={wish.id}
              onClick={() => {
                setCurrentWishIndex(index);
                setDisplayedText('');
              }}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentWishIndex
                  ? 'bg-rose-400 w-8'
                  : 'bg-rose-200 w-3 hover:bg-rose-300'
              }`}
              aria-label={`Wish ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-rose-100 via-pink-50 to-purple-100 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-700 text-lg font-light mb-4">
            "Love is not just looking at each other,<br />it's looking in the same direction together."
          </p>
          <div className="flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="w-6 h-6 text-rose-400 fill-rose-400 animate-pulse"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <p className="text-gray-600 text-sm mt-8">
            Wishing you both a lifetime of love, happiness, and cherished moments together 💕
          </p>
        </div>
      </div>
    </div>
  );
    }
