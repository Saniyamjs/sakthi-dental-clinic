import { useState, useEffect, ReactNode } from "react";
import banner1 from "@/assets/banner-1.jpg";
import banner2 from "@/assets/banner-2.jpg";
import banner3 from "@/assets/banner-3.jpg";

const heroImages = [banner1, banner2, banner3];

interface HeroBannerProps {
  children: ReactNode;
  className?: string;
}

export function HeroBanner({ children, className = "" }: HeroBannerProps) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`relative section-padding overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        {heroImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Sakthi Dental Clinic"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? "opacity-30" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/70" />
      </div>
      <div className="section-container relative z-10">
        {children}
      </div>
    </section>
  );
}
