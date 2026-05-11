"use client";

import { useRef } from "react";
import Home1 from "@/components/Home/Home1";
import Home2 from "@/components/Home/Home2";
import Home3 from "@/components/Home/Home3";
import Home4 from "@/components/Home/Home4";
import Home5 from "@/components/Home/Home5";
import Home6 from "@/components/Home/Home6";
import NaturalSounds from "@/components/NaturalSounds";
import Footer from "@/components/Footer";

export default function HomeClient() {
  const home1Ref = useRef<HTMLDivElement | null>(null);
  const home2Ref = useRef<HTMLDivElement | null>(null);
  const home3Ref = useRef<HTMLDivElement | null>(null);
  const home4Ref = useRef<HTMLDivElement | null>(null);
  const home5Ref = useRef<HTMLDivElement | null>(null);
  const home6Ref = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <Home1 refProp={home1Ref} />
      <Home2 refProp={home2Ref} />
      <Home3 refProp={home3Ref} />
      <Home4 refProp={home4Ref} />
      <Home5 refProp={home5Ref} />
      <Home6 refProp={home6Ref} />
      <NaturalSounds
        refs={{
          home1Ref,
          home2Ref,
          home3Ref,
          home4Ref,
          home5Ref,
          home6Ref,
        }}
      />
      <Footer />
    </>
  );
}
