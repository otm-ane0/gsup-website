import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { useEffect, useState } from "react";

const VideoPinSection = () => {
  const [hasMounted, setHasMounted] = useState(false);
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const isMobileClient = hasMounted && isMobile;
  const pinMode = !hasMounted ? "pending" : isMobileClient ? "mobile" : "desktop";

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useGSAP(() => {
    if (pinMode !== "desktop") return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".vd-pin-section",
        start: "-15% top",
        end: "200% top",
        scrub: 1.5,
        pin: true,
      },
    });

    tl.to(".video-box", {
      clipPath: "circle(100% at 50% 50%)",
      ease: "power1.inOut",
    });
  }, { dependencies: [pinMode] });

  return (
    <section className="vd-pin-section">
      <div
        style={{
          clipPath: isMobileClient ? "circle(100% at 50% 50%)" : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        <video src="/videos/pinvideo.mp4" playsInline muted loop autoPlay />

        <div className="abs-center md:scale-100 scale-200">
          <Image src="/images/circle-text.svg" alt="" width={500} height={500} className="spin-circle" />
          <div className="play-btn">
            <Image src="/images/play.svg" alt="" width={500} height={500} className="size-[3vw] ml-[.5vw]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPinSection;
