import { useState, useEffect, useRef } from "react";

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      
      videoRef.current.onended = () => {
        setIsVisible(false);
        setTimeout(onComplete, 600);
      };
    }

    // Fallback timeout in case video doesn't end
    const fallbackTimer = setTimeout(() => {
      if (isVisible) {
        setIsVisible(false);
        setTimeout(onComplete, 600);
      }
    }, 5000);

    return () => {
      clearTimeout(fallbackTimer);
      if (videoRef.current) {
        videoRef.current.onended = null;
      }
    };
  }, [onComplete, isVisible]);

  if (!isVisible) {
    return (
      <div 
        className="fixed inset-0 z-[9999] bg-black pointer-events-none"
        style={{ transition: "opacity 0.6s ease", opacity: 0 }}
      >
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex justify-center items-center overflow-hidden">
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