import Image from "next/image";
import { Luciernagas } from "@/components/Luciernagas";
import React from "react";
const Home1 = ({ refProp }) => {
  return (
    <>
      <Luciernagas />
      <div
        ref={refProp}
        className="relative flex justify-center md:justify-start items-start md:items-center min-h-screen gap-16"
      >
        <main className="relative min-h-screen w-full flex flex-col gap-[32px] items-center sm:items-start justify-end py-[80px]">
          <Image
            src="/images/home/background.png"
            alt="background"
            fill
            className="object-cover -z-10 mask-b-from-85% mask-b-to-100%"
            priority
          />
          <Image
            className="absolute right-4 bottom-4"
            src="/images/website_logo.png"
            width={512}
            height={512}
            alt="K6R"
          />
          <section className="h-full flex items-center justify-center bg-cover bg-center px-6 md:px-16 text-center md:text-start">
            <div className="max-w-xl text-white">
              <h1 className="text-6xl sm:text-8xl font-bold mb-4 text-white">
                WELCOME TO
                <br />
                CHECK6 ROLEPLAY
              </h1>
              <p className="text-xl sm:text-4xl font-semibold mb-6">
                Hardcore<span className="text-white/70"> ,</span> Immersive
                <span className="text-white/70"> ,</span> Unique
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="#"
                  className="flex items-center justify-center bg-white text-blue-900 sm:text-xl font-bold py-2 px-10 rounded hover:bg-gray-200 transition duration-300"
                >
                  WATCH
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center border border-white text-white sm:text-xl font-bold py-2 px-10 rounded hover:bg-white hover:text-blue-900 transition duration-300"
                >
                  GET STARTED
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Home1;
