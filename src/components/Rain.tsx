"use client";

import React, { JSX, useEffect, useState } from "react";

export default function Rain() {
  const [drops, setDrops] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generatedDrops: JSX.Element[] = Array.from({ length: 200 }).map(
      (_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * -20;
        const duration = Math.random() * 1.5 + 0.5;
        const height = Math.random() * 4 + 3;
        const opacity = Math.random();
        const blur = Math.random() > 0.7 ? "blur(1px)" : "none";

        return (
          <div
            key={i}
            className="rain-drop"
            style={{
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              height: `${height}vh`,
              opacity,
              filter: blur,
            }}
          />
        );
      }
    );

    setDrops(generatedDrops);
  }, []);

  return <div className="rain-container">{drops}</div>;
}
