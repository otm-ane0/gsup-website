import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";
import { useCallback, useEffect, useRef, useState } from "react";

interface HeroSectionProps {
  onLoaded: () => void;
  triggerAnimation: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onLoaded, triggerAnimation }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasLoadedRef = useRef(false);
  const [hasMounted, setHasMounted] = useState(false);
  
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  const isTabletClient = hasMounted && isTablet;
  const isMobileClient = hasMounted && isMobile;

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const markLoaded = useCallback(() => {
    if (hasLoadedRef.current) return;
    hasLoadedRef.current = true;
    onLoaded();
  }, [onLoaded]);

  useEffect(() => {
    const timer = setTimeout(() => {
      markLoaded();
    }, 6000);

    if (isTabletClient) {
      clearTimeout(timer);
      const imgTimer = setTimeout(markLoaded, 5000);
      return () => clearTimeout(imgTimer);
    }

    const video = videoRef.current;
    if (video) {
      if (video.readyState >= 3) {
        markLoaded();
        clearTimeout(timer);
      }
    }

    return () => clearTimeout(timer);
  }, [isTabletClient, markLoaded]);

  useEffect(() => {
    if (triggerAnimation && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => undefined);
    }
  }, [triggerAnimation]);

  useGSAP(
    () => {
      if (!triggerAnimation) return;

      const titleSplit = SplitText.create(".hero-title", {
        type: "chars",
      });

    const tl = gsap.timeline({
      delay: 1,
    });

      tl.to(".hero-content", {
        opacity: 1,
        y: 0,
        ease: "power1.inOut",
      })
        .to(
          ".hero-text-scroll",
          {
            duration: 1,
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            ease: "circ.out",
          },
          "-=0.5"
        )
        .from(
          titleSplit.chars,
          {
            yPercent: 200,
            stagger: 0.02,
            ease: "power2.out",
          },
          "-=0.5"
        );

      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-container",
          start: "1% top",
          end: "bottom top",
          scrub: true,
        },
      });
      heroTl.to(".hero-container", {
        rotate: 7,
        scale: 0.9,
        yPercent: 30,
        ease: "power1.inOut",
      });
    },
    { dependencies: [triggerAnimation] }
  );

  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        {isTabletClient ? (
          <>
            {isMobileClient && (
              <Image
                src="/images/hero-bg.webp"
                alt="hero-bg"
                width={3000}
                height={3000}
                className="absolute bottom-40 size-full object-cover"
                priority
                onLoad={markLoaded}
              />
            )}
            <Image
              src="/images/hero-img.webp"
              alt="hero-img"
              width={500}
              height={500}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto"
              priority
              onLoad={() => {
                if (!isMobileClient) {
                  markLoaded();
                }
              }}
            />
          </>
        ) : (
          <video
            ref={videoRef}
            src="/videos/herobg.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            onCanPlayThrough={markLoaded}
            onLoadedData={markLoaded}
          />
        )}
        <div className="hero-content opacity-0">
          <div className="overflow-hidden">
            <h1 className="hero-title">Freaking Delicious</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Protein + Caffeine </h1>
            </div>
          </div>
          <h2>Live life to the fullest with SPYLT: Shatter boredom and embrace your inner kid with every deliciously smooth chug.</h2>
          <div className="hero-button">
            <p>Chug a SPYLT</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
