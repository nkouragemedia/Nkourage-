import { useState, useEffect, useRef } from "react";

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    
    if (video) {
      video.currentTime = 0;
      
      // Attempt to play with error handling
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Preloader video autoplay prevented:", error);
          // Fallback: play on user interaction if needed
        });
      }
      
      video.onended = () => {
        setIsFading(true);
        setTimeout(() => {
          setIsVisible(false);
          onComplete();
        }, 600);
      };
    }

    // Fallback timeout
    const fallbackTimer = setTimeout(() => {
      if (isVisible) {
        setIsFading(true);
        setTimeout(() => {
          setIsVisible(false);
          onComplete();
        }, 600);
      }
    }, 8000); // Increased to 8 seconds for 7sec video + buffer

    return () => {
      clearTimeout(fallbackTimer);
      if (video) {
        video.onended = null;
        video.pause();
      }
    };
  }, [onComplete]);

  if (!isVisible) {
    return null; // Completely remove from DOM
  }

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-black flex justify-center items-center overflow-hidden transition-opacity duration-600 ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full h-full flex justify-center items-center p-4">
        <video
          ref={videoRef}
          className="max-w-full max-h-full w-auto h-auto object-contain md:scale-110"
          muted
          playsInline
          webkit-playsinline
          preload="auto"
        >
          <source src="/assets/Nkourage Logo For website_01.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
};

export default Preloader;