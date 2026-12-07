import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("bz_preloaded")) {
        sessionStorage.setItem("bz_preloaded", "1");
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useGSAP(
    () => {
      if (!visible) return;
      const container = rootRef.current;
      if (!container) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        gsap.to(container, {
          opacity: 0,
          duration: 0.2,
          delay: 0.1,
          ease: "power1.out",
          onComplete: () => setVisible(false),
        });
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.from(".preloader__wave", {
        scaleX: 0.35,
        opacity: 0,
        transformOrigin: "left center",
        duration: 0.42,
        ease: "power3.out",
      })
        .from(
          ".preloader__block",
          {
            y: 16,
            opacity: 0,
            duration: 0.42,
            stagger: 0.055,
            ease: "power3.out",
          },
          "-=0.28"
        )
        .from(
          ".preloader__roof",
          {
            y: 10,
            opacity: 0,
            duration: 0.36,
            ease: "power3.out",
          },
          "-=0.24"
        )
        .from(
          ".preloader__win",
          {
            scale: 0.65,
            opacity: 0,
            transformOrigin: "center center",
            duration: 0.25,
            stagger: 0.035,
            ease: "back.out(1.6)",
          },
          "-=0.18"
        )
        .fromTo(
          ".preloader__bar-fill",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.65,
            ease: "power2.inOut",
          },
          0.08
        )
        .to(
          ".preloader__inner",
          {
            y: -14,
            opacity: 0,
            duration: 0.32,
            ease: "power2.in",
          },
          "+=0.12"
        )
        .to(
          container,
          {
            opacity: 0,
            duration: 0.36,
            ease: "power2.out",
          },
          "-=0.14"
        );
    },
    { scope: rootRef, dependencies: [visible] }
  );

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="preloader"
      aria-hidden="true"
      data-preloader="active"
    >
      <div className="preloader__inner">
        <svg
          className="preloader__svg"
          viewBox="0 0 343.06 183.4"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="preloader-grad-1"
              x1="210.88"
              y1="-69.8"
              x2="208.38"
              y2="95.77"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#233c55" />
              <stop offset=".51" stopColor="#547083" />
              <stop offset="1" stopColor="#233c55" />
            </linearGradient>
            <linearGradient
              id="preloader-grad-2"
              x1="-57.11"
              y1="162.41"
              x2="260.06"
              y2="179.3"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#233c55" />
              <stop offset="1" stopColor="#547083" />
            </linearGradient>
            <linearGradient
              id="preloader-grad-3"
              x1="246.02"
              y1="116.09"
              x2="285.06"
              y2="116.09"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#233c55" />
              <stop offset="1" stopColor="#547083" />
            </linearGradient>
          </defs>
          <path
            className="preloader__block"
            fill="#233c55"
            d="M74.04,156.87c0-.78,0-1.57,0-2.36,0-21.04,0-42.07-.05-63.11,0-1.52.44-2.34,1.79-3.12,11.42-6.63,22.77-13.35,34.15-20.05.56-.33,1.15-.62,1.91-1.02v85.2c-12.54,1.48-25.02,2.95-37.8,4.46Z"
          />
          <path
            className="preloader__block"
            fill="#233c55"
            d="M120.95,152.37v-80.46c2.86,1.67,5.73,3.33,8.57,5.02,6.22,3.7,12.42,7.44,18.67,11.08,1.36.79,1.91,1.63,1.89,3.27-.25,15.38-.41,30.77-.53,46.15-.01,1.38-.38,2.25-1.6,3.01-4.89,3.04-9.89,5.95-14.49,9.38-3.82,2.84-7.9,2.76-12.51,2.54Z"
          />
          <path
            className="preloader__block"
            fill="#233c55"
            d="M155.74,135.68c0-8.02,0-15.7,0-23.38,0-8.22-.03-16.44.03-24.66,0-1.23-.4-1.88-1.46-2.5-8.69-5.09-17.33-10.27-26.02-15.35-1.32-.77-1.79-1.63-1.77-3.17.07-9.35.06-18.71-.02-28.06-.01-1.43.39-2.31,1.58-3.11,12.23-8.36,24.43-16.77,36.64-25.15,3.79-2.6,7.59-5.17,11.85-8.06,0,1.19,0,1.95,0,2.7,0,38.55-.01,77.11-.08,115.66,0,.83-.49,2-1.14,2.44-6.16,4.11-12.41,8.09-18.63,12.1-.21.14-.43.25-.97.55Z"
          />
          <path
            className="preloader__block"
            fill="url(#preloader-grad-1)"
            d="M183.42,7.65c4.03,2.82,7.78,5.45,11.54,8.06,12.61,8.76,25.21,17.53,37.83,26.26,1,.69,1.56,1.35,1.56,2.7-.05,24.39-.04,48.78-.04,73.17,0,.58,0,1.16,0,2.19-2.01-1.49-3.78-2.66-5.34-4.05-.46-.41-.48-1.47-.48-2.23-.03-19.51-.04-39.03-.05-58.54,0-2.07-.18-4.16.03-6.21.23-2.17-.51-3.56-2.43-4.46-.65-.3-1.23-.74-2.09-1.26v68.89c-2.16-1.67-4.02-2.91-5.59-4.44-.51-.5-.36-1.77-.36-2.68-.02-20.65-.14-41.3.1-61.95.04-3.69-1.49-5.28-4.67-6.5v67.45c-1.51-1.04-2.69-1.86-3.91-2.7-.58.31-1.15.62-1.94,1.03-.04-.72-.11-1.28-.11-1.84,0-21.79-.04-43.57.06-65.36.01-2.29-.54-3.79-2.65-4.71-.71-.31-1.34-.82-2.39-1.48,0,2.67,0,5.03,0,7.39,0,22.45,0,44.91.05,67.36,0,1.62-.48,2.6-1.88,3.34-1.45.76-2.81,1.7-4.48,2.72,0-1.48,0-2.66,0-3.84,0-26.13-.03-52.26.07-78.39,0-2.24-.6-3.65-2.55-4.61-.93-.46-1.77-1.09-3-1.87,0,2,0,3.58,0,5.15,0,28.07,0,56.13.07,84.2,0,2.1-.48,3.51-2.42,4.48-1.64.82-3.14,1.92-4.93,3.04V7.65Z"
          />
          <path
            className="preloader__block"
            fill="url(#preloader-grad-3)"
            d="M246.15,71.77c6.03,3.74,11.71,7.28,17.4,10.78,6.51,4.01,13.05,7.96,19.51,12.04.77.49,1.61,1.62,1.62,2.47.19,20.49.27,40.98.37,61.48,0,.46-.05.92-.11,1.88-1.8-1.34-3.35-2.43-4.85-3.61-10.77-8.49-21.54-16.97-32.26-25.52-.69-.55-1.37-1.6-1.38-2.42-.21-18.6-.32-37.2-.45-55.8,0-.29.06-.59.13-1.29Z"
          />
          <path
            className="preloader__roof"
            fill="#233c55"
            d="M208.34,121.35c-14.27,9.52-28.41,18.87-42.46,28.35-6.63,4.47-6.56,4.5-14.55,3.6-3.75-.42-7.54-.48-11.93-.74,3.21-2.11,5.94-3.95,8.71-5.73,19.64-12.62,39.3-25.22,58.91-37.88,1.37-.89,2.25-.78,3.5.16,22.84,17.16,45.71,34.27,68.56,51.41,4.19,3.14,8.34,6.34,12.37,9.95-3.49-.18-6.98-.35-10.47-.57-.35-.02-.68-.38-1.01-.6-21.62-14.46-43.25-28.93-64.87-43.4-2.22-1.48-4.42-2.98-6.76-4.55Z"
          />
          <path
            className="preloader__win"
            fill="#547083"
            d="M197.93,146.86v-8.47h8.69v8.47h-8.69Z"
          />
          <path
            className="preloader__win"
            fill="#547083"
            d="M209.57,146.81v-8.38h8.58v8.38h-8.58Z"
          />
          <path
            className="preloader__win"
            fill="#547083"
            d="M197.92,157.99v-8.43h8.66v8.43h-8.66Z"
          />
          <path
            className="preloader__win"
            fill="#547083"
            d="M209.52,157.98v-8.43h8.62v8.43h-8.62Z"
          />
          <path
            className="preloader__wave"
            fill="url(#preloader-grad-2)"
            d="M336.76,174.46c-8.53,1.42-17.03,3.05-25.6,4.2-15.85,2.13-31.82,2.82-47.79,2.36-12.27-.35-24.55-1.19-36.78-2.24-12.7-1.09-25.35-2.67-38.02-4.09-11.14-1.25-22.26-2.76-33.42-3.79-10.64-.98-21.31-1.67-31.98-2.15-8.67-.39-17.38-.69-26.05-.32-12.8.54-25.6,1.5-38.36,2.68-16.62,1.54-33,4.7-49.27,8.42-1.03.24-2.05.51-3.2.44,2.44-.96,4.87-1.93,7.32-2.88,19.87-7.66,40.43-12.61,61.5-15.48,18.83-2.57,37.75-3.78,56.75-3.22,17.77.52,35.43,2.34,53,5,17.54,2.65,35.08,5.41,52.68,7.57,13.84,1.7,27.76,3,41.68,3.7,13.46.67,26.97.46,40.45.41,4.92-.02,9.84-.7,14.77-1.06.73-.05,1.46,0,2.19,0,.04.15.08.31.13.46Z"
          />
        </svg>
        <div className="preloader__bar">
          <div className="preloader__bar-fill" />
        </div>
      </div>
    </div>
  );
}
