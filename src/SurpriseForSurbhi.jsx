import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import {
  Heart,
  Sparkles,
  Gift,
  Music,
  Smile,
  MailOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// 💖 CONFIGURATION
const CONFIG = {
  FRIEND_NAME: "Surbhi",
  YOUR_NAME: "Sanskar",
  PLAYLIST_LINK: "https://open.spotify.com/playlist/2fhZWRMy70j5cfm376TG1w?si=qp4vWENkRLqciwkDObpJxQ",
  PHOTOS: [
    "/photos/surbhi2.jpg",
    "/photos/surbhi3.jpg",
    "/photos/surbhi4.jpg",
    "/photos/surbhi5.jpg",
    "/photos/surbhi6.jpg",
  ],
  CAPTIONS: [
    "Still my favorite picture of you 💕",
    "Every time I see this, I smile.",
    "This one always feels like a warm hug.",
    "That laugh—my favorite sound.",
    "You have no idea how perfect this moment was.",
    "Because you make everything beautiful.",
  ],
  LETTER: `
Hey Surbhi 💖,

I know some days can feel a little heavy, so I wanted to make you something small to remind you of how loved and valued you are.

You are strong, kind, and beautiful in the quietest ways. You make everything better. You are that person in my life that I could never ever want to lose — you are my family, my home, and you have this rare gift of bringing smiles wherever you go.

You have been so supportive as a friend — you’ve helped me in every possible way. Because of you, I am a better person today. Thank you for doing that. I love you, Surbhi 💫

Never forget how important you are to me. You truly make life brighter.

With all my love,  
— Sanskar
  `.trim(),
  COMPLIMENTS: [
    "Your smile could brighten the darkest day.",
    "You make everything around you calm and beautiful.",
    "You have the most genuine and pure heart.",
    "You’re the reason someone believes in goodness.",
    "You make life sweeter just by being in it.",
  ],
  REASONS_I_ADORE_YOU: [
    "You listen with kindness.",
    "You bring out the best in people.",
    "You notice the little things that matter.",
    "You never stop caring.",
    "You make love feel simple and real.",
  ],
};

// ❤ Floating hearts
const FloatingHearts = () => {
  const hearts = Array.from({ length: 12 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: ["100%", "-10%"], opacity: [0, 1, 0.6, 0] }}
          transition={{ duration: 8 + (i % 5), repeat: Infinity, delay: i * 0.4 }}
          className="absolute"
          style={{ left: `${(i * 8 + 5) % 95}%` }}
        >
          <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-pink-300" />
        </motion.div>
      ))}
    </div>
  );
};

// ✨ Glass card wrapper
const GlassCard = ({ children, className = "" }) => (
  <div
    className={`backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl ${className}`}
  >
    {children}
  </div>
);

// 🖼 Photo Carousel
const PhotoCarousel = ({ photos, captions }) => {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((prev) => (prev + 1) % photos.length);
  const prev = () => setIndex((prev) => (prev - 1 + photos.length) % photos.length);

  return (
    <GlassCard className="p-3 sm:p-4 w-full max-w-3xl mx-auto mt-6">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-black">
        {photos.length > 0 && (
          <motion.img
            key={index}
            src={photos[index]}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />
        )}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <p className="text-center text-sm mt-2 opacity-80">
        {index + 1} / {photos.length}
      </p>
      <p className="text-center text-base italic opacity-70">{captions[index]}</p>
    </GlassCard>
  );
};

// 🌟 Main Page
export default function SurpriseForSurbhi() {
  const [opened, setOpened] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [openLetter, setOpenLetter] = useState(false);
  const [compliment, setCompliment] = useState(CONFIG.COMPLIMENTS[0]);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const newCompliment = () => {
    const random = Math.floor(Math.random() * CONFIG.COMPLIMENTS.length);
    setCompliment(CONFIG.COMPLIMENTS[random]);
  };

  const openSpotify = () => {
    const url = CONFIG.PLAYLIST_LINK.trim();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // 🎁 Intro screen before reveal
  if (!opened) {
    return (
      <div
        onClick={() => setOpened(true)}
        className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f0c29] to-[#302b63] text-white text-center cursor-pointer"
      >
        <Gift className="w-14 h-14 mb-3 text-pink-300" />
        <p className="text-2xl font-semibold">Tap to open your surprise 💝</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="min-h-screen w-full relative text-white overflow-x-hidden"
      style={{
        background: "linear-gradient(120deg, #0f0c29, #302b63, #24243e)",
      }}
    >
      {confetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={300}
          recycle={false}
          onConfettiComplete={() => setConfetti(false)}
        />
      )}

      <FloatingHearts />

      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16 space-y-10">
        {/* Header */}
        <GlassCard className="p-6 sm:p-10 text-center">
          <div className="flex justify-center items-center gap-2 mb-6">
            <Sparkles className="w-7 h-7 text-pink-200" />
            <h1 className="text-4xl sm:text-5xl font-extrabold">
              For {CONFIG.FRIEND_NAME}, from {CONFIG.YOUR_NAME}
            </h1>
            <Heart className="w-7 h-7 text-pink-300" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-lg sm:text-xl md:text-2xl leading-relaxed text-center"
          >
            Hey {CONFIG.FRIEND_NAME} ✨  
            <br />
            You deserve something beautiful today.  
            <br />
            So I made this little space just for you.  
            <br />
            Because you mean that much to me 💖
          </motion.div>

          {/* Buttons */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              onClick={() => setOpenLetter(true)}
              className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 bg-white/20 hover:bg-white/30 transition"
            >
              <MailOpen className="w-5 h-5" /> Read Letter 💌
            </button>

            <button
              onClick={openSpotify}
              className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 bg-white/20 hover:bg-white/30 transition"
            >
              <Music className="w-5 h-5" /> Play a vibe 🎶
            </button>

            <button
              onClick={() => setConfetti(true)}
              className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 bg-white/20 hover:bg-white/30 transition"
            >
              <Gift className="w-5 h-5" /> Celebrate 🎉
            </button>
          </div>
        </GlassCard>

        {/* Compliment */}
        <GlassCard className="p-6 text-center">
          <div className="flex items-center justify-center gap-2 opacity-80">
            <Smile className="w-5 h-5" />
            <span className="uppercase tracking-widest text-xs">Instant Smile</span>
          </div>
          <p className="text-xl sm:text-2xl mt-3">{compliment}</p>
          <button
            onClick={newCompliment}
            className="mt-4 rounded-xl px-4 py-2 bg-white/20 hover:bg-white/30 transition"
          >
            Show another 💫
          </button>
        </GlassCard>

        {/* Photos */}
        <PhotoCarousel photos={CONFIG.PHOTOS} captions={CONFIG.CAPTIONS} />

        {/* Reasons */}
        <GlassCard className="p-8">
          <h2 className="text-3xl font-bold mb-4 text-center">
            Five little reasons you’re amazing
          </h2>
          <ul className="grid md:grid-cols-2 gap-3 list-disc pl-5 marker:text-white/70 text-lg">
            {CONFIG.REASONS_I_ADORE_YOU.map((r, i) => (
              <li key={i} className="opacity-95">
                {r}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      {/* Letter Modal (fixed for mobile scroll + top-right close button) */}
<AnimatePresence>
  {openLetter && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 overflow-y-auto"
      onClick={() => setOpenLetter(false)}
    >
      <motion.div
        initial={{ y: 30, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 140, damping: 18 }}
        className="w-full max-w-2xl my-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <GlassCard className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto relative">
          {/* Top-right close icon */}
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white transition"
            onClick={() => setOpenLetter(false)}
          >
            ✖
          </button>

          <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 flex items-center gap-2">
            <MailOpen className="w-6 h-6" /> A Letter for {CONFIG.FRIEND_NAME}
          </h3>

          <p className="leading-relaxed whitespace-pre-wrap text-base sm:text-lg opacity-95 mb-8">
            {CONFIG.LETTER}
          </p>

          {/* Sticky Close Button */}
          <div className="flex justify-end sticky bottom-0 bg-transparent pt-3">
            <button
              className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 transition"
              onClick={() => setOpenLetter(false)}
            >
              Close
            </button>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

{/* Footer with glowing heart */}
<div className="pb-8 text-center opacity-80 text-sm">
  Made with 💖 by {CONFIG.YOUR_NAME}
  <motion.div
    animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
    transition={{ duration: 1.6, repeat: Infinity }}
    className="text-pink-400 text-2xl mt-2"
  >
    ❤
  </motion.div>
  <p className="text-center mt-4 opacity-80 text-sm italic">
    “You’ll never really know how much you mean to me, {CONFIG.FRIEND_NAME}.” 💌
  </p>
</div>
</motion.div>
);
}