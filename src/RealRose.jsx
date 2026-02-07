import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./App.css";

const petalImages = [
  "/public1/petals1.png",
  "/public1/petals2.png",
  "/public1/petals4.png",
  "/public1/petals5.png",
];

let activePetals = 0;

export default function RealRose() {
  const videoRef = useRef(null);
  const startedRef = useRef(false);
  const holdingRef = useRef(false);

  const [ended, setEnded] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    /* ▶️ PLAY ONLY ONCE */
    if (!startedRef.current) {
      startedRef.current = true;
      video.currentTime = 0;
      video.playbackRate = 0.35;
      video.style.filter = "blur(0px)";
      video.play();
    }

    /* 🖱️ Mouse → speed only */
    const handleMove = (e) => {
      if (ended || holdingRef.current) return;

      const cx = Math.min(Math.max(e.clientX / window.innerWidth, 0), 1);
      video.playbackRate = 0.25 + cx * 0.75;
    };

    /* ✋ Long press pause */
    const handleDown = () => {
      if (ended) return;
      holdingRef.current = true;
      video.pause();
    };

    const handleUp = () => {
      if (ended) return;
      holdingRef.current = false;
      video.play();
    };

    /* ⏹️ BLUR + STOP LOGIC */
    const handleTimeUpdate = () => {
      if (ended || !video.duration) return;

      const timeLeft = video.duration - video.currentTime;

      // 🎥 Start blur 2s before end
      if (timeLeft <= 2 && timeLeft > 1) {
        const progress = 1 - (timeLeft - 1); // 0 → 1
        gsap.to(video, {
          filter: `blur(${progress * 6}px)`,
          duration: 0.3,
          ease: "power2.out",
        });
      }

      // ⏹️ Freeze 1s before end
      if (timeLeft <= 1) {
        video.pause();
        video.currentTime = video.duration - 1;

        setEnded(true);
        setShowText(true);
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    video.addEventListener("timeupdate", handleTimeUpdate);

    const petalInterval = setInterval(() => {
      if (!ended) spawnPetal();
    }, 6000);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      clearInterval(petalInterval);
    };
  }, [ended]);

  /* 🍃 Falling petals */
  const spawnPetal = () => {
    if (activePetals >= 5) return;
    activePetals++;

    const img = document.createElement("img");
    img.src = petalImages[Math.floor(Math.random() * petalImages.length)];
    img.className = "falling-petal";

    document.body.appendChild(img);

    gsap.fromTo(
      img,
      {
        x: Math.random() * window.innerWidth,
        y: -120,
        rotation: Math.random() * 180,
        opacity: 0.8,
      },
      {
        y: window.innerHeight + 200,
        rotation: "+=360",
        duration: 7,
        ease: "power1.out",
        onComplete: () => {
          activePetals--;
          img.remove();
        },
      }
    );
  };

  /* 🔁 Replay */
  const replay = () => {
    const video = videoRef.current;
    if (!video) return;

    setEnded(false);
    setShowText(false);
    startedRef.current = false;

    gsap.set(video, { filter: "blur(0px)" });

    video.currentTime = 0;
    video.playbackRate = 0.35;
    video.play();
  };

  return (
    <div className="real-rose">
      <video
        ref={videoRef}
        className="rose-video"
        src="/public1/rose.mp4"
        muted
        playsInline
        preload="auto"
      />

      {showText && (
        <div className="ending-stack fade-in">
          <div className="final-text">
            <p>Some roses bloom only once…</p>
            <span>for one person.</span>

            <div className="rose-day-text">
              HAPPY ROSE DAY CHOTII 😝🎀
            </div>
          </div>

          <button className="replay-btn" onClick={replay}>
            Bloom Again 🌹
          </button>
        </div>
      )}
    </div>
  );
}
