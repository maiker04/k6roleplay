import React from "react";
import Image from "next/image";
import Starfall from "@/components/StarFall";

const Home3 = ({refProp}) => {
  return (
    <div
      ref={refProp}
      className="flex justify-center md:justify-start items-start md:items-center min-h-screen gap-16"
    >
      <main className="relative min-h-screen w-full flex flex-col gap-[32px] items-center sm:items-start justify-start py-[40px] ">
        <div className="absolute right-4 top-4 z-0 opacity-[0.3] md:opacity-[1]">
          <Image src="/images/logo.png" width={252} height={237} alt="K6R" />
        </div>
        <Starfall />
        <Image
          src="/images/home/background3.png"
          alt="background"
          fill
          className="object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />
        <section className="relative w-full h-full flex flex-col items-center justify-center bg-cover bg-center px-6 md:px-16 text-center md:text-start pt-[140px]">
          <div className="flex w-full h-[auto] absolute top-0 items-center gap-[40px] px-[4rem]">
            <h1 className="text-[2.5rem] md:text-[5.5rem] whitespace-nowrap text-white">
              WHO WILL YOU BECOME
            </h1>
          </div>

          <div className="w-full flex flex-wrap gap-[20px] justify-center sm:justify-start py-[40px]">
            <div className="text-white relative rounded-[15px] h-[629px] w-full sm:w-[651px] bg-[#062047]/40 flex flex-col items-start justify-center gap-[10px] sm:px-[6rem] py-[3rem] backdrop-blur-sm">
              <h1 className="text-[40px] leading-[30px]">BECOME CRIMINAL</h1>
              <p className="text-[18px] text-[#FFF]/70">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consectetur commodi vel laboriosam sit! Amet dicta distinctio,
                exercitationem in quo odio adipisci, vero natus officiis sed
                cumque vitae, quis fugit blanditiis.
              </p>
              <p className="text-[22px]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                delectus fuga, distinctio porro optio doloribus quibusdam unde
                blanditiis commodi tempore. Suscipit aliquid amet rem ducimus
                odit debitis accusamus minima laborum. Eius, excepturi odio.
                Sunt dolorem amet dignissimos, aliquid temporibus sequi nemo
                provident ratione illum reiciendis porro assumenda, quia atque.
                Inventore repudiandae illum accusantium esse qui, pariatur
                necessitatibus iure reprehenderit nesciunt!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
                <a
                  href="#"
                  className="flex w-full items-center justify-center bg-white text-blue-900 sm:text-xl font-bold py-2 px-10 rounded hover:bg-gray-200 transition duration-300"
                >
                  WATCH
                </a>
                <a
                  href="#"
                  className="flex w-full items-center justify-center border border-white text-white sm:text-xl font-bold py-2 px-10 rounded hover:bg-white hover:text-blue-900 transition duration-300"
                >
                  GET STARTED
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home3;
