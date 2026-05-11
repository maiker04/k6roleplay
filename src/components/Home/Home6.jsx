import React from "react";
import Image from "next/image";

const roadmapItems = [
  {
    title: "CHECK6: NEWCOMERS",
    subtitle: "The Official Trailer",
    img: "/images/home/roadmap/1.png",
    cta: "WATCH NOW",
    grid: "lg:col-span-3",
  },
  {
    title: "CHECK6: NEWCOMERS",
    subtitle: "The Official Trailer",
    img: "/images/home/roadmap/2.png",
    cta: "WATCH NOW",
    grid: "lg:col-span-3",
  },
  {
    title: "CHECK6: NEWCOMERS",
    subtitle: "The Official Trailer",
    img: "/images/home/roadmap/3.png",
    cta: "WATCH NOW",
    grid: "lg:col-span-4",
  },
  {
    title: "HOW TO START PLAYING",
    subtitle: "GETTING STARTED",
    date: "JULY 30 2024",
    time: "17:15",
    teams: "MAIN VS VITALITY",
    cta: "WATCH TUTORIAL",
    img: null,
    isTutorial: true,
    grid: "lg:col-span-2",
  },
  {
    title: "CHECK6: NEWCOMERS",
    subtitle: "The Official Trailer",
    img: "/images/home/roadmap/4.png",
    hasPlay: true,
    grid: "lg:col-span-3",
  },
  {
    title: "CHECK6: NEWCOMERS",
    subtitle: "The Official Trailer",
    img: "/images/home/roadmap/5.png",
    hasPlay: true,
    grid: "lg:col-span-3",
  },
  {
    title: "CHECK6: NEWCOMERS",
    subtitle: "The Official Trailer",
    img: "/images/home/roadmap/6.png",
    cta: "WATCH NOW",
    grid: "col-span-full",
  },
];

const Home6 = ({ refProp }) => {
  return (
    <div
      ref={ refProp }
      className="flex justify-center md:justify-start items-start md:items-center min-h-screen gap-16"
    >
      <main className="relative min-h-screen w-full flex flex-col gap-[32px] items-center sm:items-start justify-start py-[40px]">
        <div className="absolute right-4 top-4 z-1 sm:block hidden">
          <Image src="/images/logo.png" width={252} height={237} alt="K6R" />
        </div>
        <Image
          src="/images/home/background3.png"
          alt="background"
          fill
          className="object-cover -z-10"
          priority
        />
        <section className="relative w-full h-full flex flex-col items-center justify-center bg-cover bg-center px-6 md:px-16 text-center md:text-start pt-[140px]">
          <div className="flex w-full absolute top-0 items-center gap-[40px] px-[4rem]">
            <h1 className="text-[3.5rem] md:text-[5.5rem] whitespace-nowrap text-white">
              ROADMAP
            </h1>
          </div>

          {/* GRID */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 pt-[120px]">
            {roadmapItems.map((item, index) => (
              <div
                key={index}
                className={`relative h-[250px] w-full rounded overflow-hidden group rounded-[5px] border-[5px] border-white ${
                  item.grid
                } ${
                  item.isTutorial
                    ? "bg-[#0d1b2a] flex flex-col items-center justify-center"
                    : ""
                }`}
              >
                {/* Background Image */}
                {item.img && (
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                  />
                )}

                {/* Overlay */}
                {!item.isTutorial && (
                  <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
                )}

                {/* Content */}
                <div
                  className={`z-20 p-6 flex ${
                    item.isTutorial
                      ? "justify-center item-center"
                      : "absolute inset-0 flex-col justify-end"
                  }`}
                >
                  {!item.isTutorial && (
                    <>
                      {item.subtitle && (
                        <span className="text-sm text-white/80 mb-1">
                          {item.subtitle}
                        </span>
                      )}
                      <h3 className="text-white font-bold text-xl leading-tight">
                        {item.title}
                      </h3>

                      {item.cta && (
                        <button className="mt-2 w-fit bg-white text-black font-bold py-1 px-4 text-sm rounded hover:bg-gray-200 transition">
                          {item.cta}
                        </button>
                      )}
                    </>
                  )}

                  {item.hasPlay && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-[60px] h-[60px] bg-white rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-red-600">
                        <div className="w-0 h-0 border-l-[16px] border-y-[10px] border-l-black border-y-transparent ml-1 transition-colors duration-300 group-hover:border-l-white" />
                      </div>
                    </div>
                  )}

                  {item.isTutorial && (
                    <div className="text-white flex flex-col gap-1 items-center text-center">
                      <p className="text-4 uppercase tracking-wide">
                        {item.subtitle}
                      </p>
                      <h4 className="text-lg font-bold leading-tight text-[12px]">
                        {item.title}
                      </h4>
                      <p className="text-sm ">
                        {item.teams}
                        <br />
                        {item.time} • {item.date}
                      </p>
                      <button className="mt-2 w-fit bg-white text-black font-bold py-1 px-4 text-sm rounded hover:bg-gray-200 transition">
                        {item.cta}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home6;
