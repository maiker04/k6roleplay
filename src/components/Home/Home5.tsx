"use client";

import React, { RefObject, useRef } from "react";
import Image from "next/image";
import { IoIosArrowRoundDown, IoIosArrowRoundUp } from "react-icons/io";

interface Home5Props {
  refProp: RefObject<HTMLDivElement | null>;
}

const Home5 = ({ refProp }: Home5Props) => {
  const ulRef = useRef<HTMLUListElement | null>(null);

  const scrollDown = () => {
    if (ulRef.current) {
      ulRef.current.scrollTop += 100;
    }
  };
  const scrollUp = () => {
    if (ulRef.current) {
      ulRef.current.scrollTop -= 100;
    }
  };

  return (
    <div
      ref={refProp}
      className="flex justify-center md:justify-start items-start md:items-center min-h-screen gap-16"
    >
      <main className="relative min-h-screen w-full flex flex-col gap-[32px] items-center sm:items-start justify-start py-[40px] ">
        <Image
          src="/images/home/background4.png"
          alt="background"
          fill
          className="object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100% opacity-[0.6]"
          priority
        />
        <Image
          className="absolute right-4 bottom-4"
          src="/images/website_logo.png"
          width={512}
          height={512}
          alt="K6R"
        />
        <section className="relative w-full h-full flex flex-col items-center justify-center bg-cover bg-center px-6 md:px-16 text-center md:text-start pt-[140px]">
          <div className="flex w-full h-[auto] absolute top-0 items-center gap-[40px] px-[4rem]">
            <h1 className="text-[3.5rem] md:text-[4rem] whitespace-nowrap text-white">
              Roadmap
            </h1>
            <div className="w-full border-b border-white h-[100%]"></div>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap">
            <div className="flex flex-col gap-[20px] w-full text-[30px] items-center sm:items-start text-white">
              <p>PLANNED</p>
              <IoIosArrowRoundUp
                onClick={scrollUp}
                className="cursor-pointer"
              />
              <ul
                ref={ulRef}
                className="max-h-[70%] overflow-hidden overflow-y-scroll no-scrollbar"
              >
                <li>Developers</li>
                <li>Releases</li>
                <li>Seasons</li>
                <li>December</li>
                <li>November</li>
                <li>October</li>
                <li>September</li>
                <li>August</li>
                <li>July</li>
                <li>June</li>
                <li>May</li>
                <li>April</li>
                <li>March</li>
                <li>February</li>
                <li>January</li>
              </ul>
              <IoIosArrowRoundDown
                onClick={scrollDown}
                className="cursor-pointer"
              />
            </div>
            <div className="p-[40px] w-full text-white">
              <p className="text-[3.5rem] md:text-[5rem]">PLANNED UPDATES</p>
              <br></br>
              <div className="flex flex-col gap-[10px]">
                <p className="text-[1.2rem]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Dolore accusantium, et nesciunt debitis hic exercitationem
                  ducimus praesentium accusamus consectetur atque quisquam quia!
                  Nesciunt dolorum voluptatem, incidunt minus expedita illo
                  accusantium.
                </p>
                <p className="text-[1.2rem]">
                  Praesentium accusamus consectetur atque quisquam quia!
                  Nesciunt dolorum voluptatem, incidunt minus expedita illo
                  accusantium.
                </p>
                <p className="text-[1.2rem]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Dolore accusantium, et nesciunt debitis hic exercitationem
                  ducimus praesentium accusamus consectetur atque quisquam quia!
                  Nesciunt dolorum voluptatem, incidunt minus expedita illo
                  accusantium.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home5;
