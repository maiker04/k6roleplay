"use client";

import { useEffect, useRef } from "react";

const FireflyCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const c = canvas.getContext("2d");
    if (!c) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    class Firefly {
      x: number;
      y: number;
      s: number;
      ang: number;
      v: number;

      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.s = Math.random() * 4;
        this.ang = Math.random() * 2 * Math.PI;
        this.v = (this.s * this.s) / 30;
      }

      move() {
        this.x += this.v * Math.cos(this.ang);
        this.y += this.v * Math.sin(this.ang);
        this.ang += (Math.random() * 20 * Math.PI) / 180 - (10 * Math.PI) / 180;
      }

      show(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.s, 0, 2 * Math.PI);
        ctx.fillStyle = "#fddba3";
        ctx.fill();
      }
    }

    const fireflies: Firefly[] = [];

    function draw(ctx: CanvasRenderingContext2D) {
      if (fireflies.length < 100) {
        for (let j = 0; j < 10; j++) {
          fireflies.push(new Firefly());
        }
      }

      for (let i = 0; i < fireflies.length; i++) {
        fireflies[i].move();
        fireflies[i].show(ctx);
        if (
          fireflies[i].x < 0 ||
          fireflies[i].x > w ||
          fireflies[i].y < 0 ||
          fireflies[i].y > h
        ) {
          fireflies.splice(i, 1);
        }
      }
    }

    function loop() {
      requestAnimationFrame(loop);
      if (!c) return;
      c.clearRect(0, 0, w, h);
      draw(c);
    }

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    loop();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <style>{`
        canvas {
          position: absolute;
          top: 0;
          left: 0;
          filter: blur(1px);
          z-index: 0;
        }
      `}</style>
      <canvas ref={canvasRef} id="canvas" />
    </>
  );
};

export default FireflyCanvas;
