"use client";

import React, { useEffect, useState } from "react";

const DripDrop = () => {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const generatedRipples = Array.from({ length: 20 }).map((_, i) => {
      const left = Math.random() * 100;
      const bottom = Math.random() * 15;
      const delay = Math.random() * 3;
      const scale = Math.random() * 0.9 + 1;

      return (
        <div
          key={i}
          className="ripple"
          style={{
            left: `${left}%`,
            bottom: `${bottom}%`,
            animationDelay: `${delay}s`,
            transform: `scale(${scale}) rotateX(80deg)`,
          }}
        />
      );
    });
    setRipples(generatedRipples);
  }, []);

  return <div className="ripples-wrapper">{ripples}</div>;
};

export default DripDrop;
