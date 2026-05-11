"use client";

import React, { useEffect, useRef, useState } from "react";

const NaturalSounds = ({ refs }) => {
  const audioRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];
  const [isAudioAllowed, setIsAudioAllowed] = useState(false);
  const [onlyFirst, setOnlyFirst] = useState(false);

  const handleAllowAudio = () => {
    audioRefs.forEach((ref) => {
      if (ref.current) {
        ref.current.play().catch((e) => {
          console.warn("Play error:", e);
        });
      }
    });
    setIsAudioAllowed(true);
    setOnlyFirst(true);
  };

  const handleDisableAudio = () => {
    audioRefs.forEach((ref) => {
      if (ref.current) {
        try {
          ref.current.pause();
          ref.current.currentTime = 0;
        } catch (e) {
          console.warn("Audio stop error:", e);
        }
      }
    });
    setIsAudioAllowed(false);
  };

  useEffect(() => {
    if (!isAudioAllowed) return;

    const audioElements = audioRefs.map((ref) => ref.current);
    const sectionElements = [
      refs.home1Ref.current,
      refs.home2Ref.current,
      refs.home3Ref.current,
      refs.home4Ref.current,
      refs.home5Ref.current,
      refs.home6Ref.current,
    ];

    audioElements.forEach((audio) => {
      if (audio) {
        audio.volume = 0;
        audio.loop = true;
      }
    });

    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      const volumeFactors = [0.3, 0.8, 0.8, 0.8, 0.8, 0.8];

      sectionElements.forEach((section, i) => {
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const centerDistance = Math.abs(
          rect.top + rect.height / 2 - windowHeight / 2
        );
        const maxDistance = windowHeight;

        let volume = 1 - centerDistance / maxDistance;
        volume = Math.max(0, Math.min(1, volume));

        volume *= volumeFactors[i] ?? 1;

        if (audioElements[i]) {
          audioElements[i].volume = volume;
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isAudioAllowed, refs, onlyFirst]);

  return (
    <>
      {!onlyFirst && (
        <div
          onClick={handleAllowAudio}
          className="fixed inset-0 z-[9999] bg-black/80 flex items-center justify-center cursor-pointer"
        >
          <div className="relative text-white text-center">
            <p className="text-xl mb-4">Welcome</p>
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 animate-ping rounded-full bg-white opacity-75"></div>
              <div className="absolute inset-0 rounded-full bg-white"></div>
              <span className="absolute inset-0 flex items-center justify-center text-black font-bold">
                Click
              </span>
            </div>
            <p className="mt-4 text-sm">click anywhere</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOnlyFirst(true);
              }}
              className="z-[10000] bg-black text-white px-4 py-2 rounded z-200"
            >
              Continue Without Sound
            </button>
          </div>
        </div>
      )}
      <button
        onClick={isAudioAllowed ? handleDisableAudio : handleAllowAudio}
        className="fixed right-4 bottom-4 z-50 bg-black text-white px-4 py-2 rounded z-200"
      >
        {isAudioAllowed ? <>Disable Sound</> : <>Enable Sound</>}
      </button>
      <audio ref={audioRefs[0]} src="/sounds/selva.mp3" />
      <audio ref={audioRefs[1]} src="/sounds/lluvia.mp3" />
      <audio ref={audioRefs[2]} src="/sounds/ciudad.mp3" />
      <audio ref={audioRefs[3]} src="/sounds/bares.mp3" />
      <audio ref={audioRefs[4]} src="/sounds/bares.mp3" />
      <audio ref={audioRefs[5]} src="/sounds/ciudad.mp3" />
    </>
  );
};

export default NaturalSounds;
