import React, { RefObject } from "react";
import { ReactNode } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
import Rain from "@/components/Rain";
import DripDrop from "@/components/DripDrop";

type DivElement = {
  children: ReactNode;
};

type CardElementType = {
  image: string;
  tag: string;
  title: string;
  link: string;
};

export const NavElement = ({ children }: DivElement) => (
  <div className="hover:text-blue-500 duration-[.2s] cursor-pointer text-white">
    {children}
  </div>
);
export const CardElement = ({ image, tag, title, link }: CardElementType) => (
  <div className="text-white relative rounded-[15px] h-[539px] w-[376px] bg-[#062047]/40 flex flex-col items-start justify-end gap-[10px] p-[20px] backdrop-blur-sm hover:transform-[translateY(-10px)] duration-[.3s] hover:scale-[1.03]">
    <div className="absolute right-4 top-4 z-1">
      <Image src="/images/logo.png" width={50} height={50} alt="K6R" />
    </div>
    <div className="relative w-full h-full">
      <Image src={image} alt="background" className="object-cover" fill />
    </div>
    <div className="bg-[#1e1e1e] rounded-[20px] py-[5px] px-[10px] text-[12px]">
      {tag}
    </div>
    <div className="text-[#ffffffaa]">13 Feb 2024</div>
    <h1 className="text-[30px] leading-[30px]">{title}</h1>
    <Link href={link}>
      <p className="flex w-full whitespace-nowrap items-center text-[30px] gap-[20px] p-0 m-0">
        READ MORE <FaArrowRightLong className="text-[40px]" />
      </p>
    </Link>
  </div>
);

interface Home2Props {
  refProp: RefObject<HTMLDivElement | null>;
}

const Home2 = ({ refProp }: Home2Props) => {
  return (
    <div
      ref={refProp}
      className="flex justify-center md:justify-start items-start md:items-center min-h-screen gap-16"
    >
      <main className="relative min-h-screen w-full flex flex-col gap-[32px] items-center sm:items-start justify-start py-[40px] ">
        <div className="absolute top-0 w-full h-full">
          <Rain />
        </div>
        <DripDrop />
        <Image
          src="/images/home/background2.png"
          alt="background"
          fill
          className="object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />

        <section className="relative w-full h-full flex flex-col items-center justify-center bg-cover bg-center px-6 md:px-16 text-center md:text-start pt-[140px]">
          <div className="flex w-full h-[auto] absolute top-0 items-center gap-[40px] px-[4rem]">
            <h1 className="text-[3.5rem] md:text-[5.5rem] whitespace-nowrap text-white">
              LATEST NEWS
            </h1>
            <div className="w-full border-b border-white h-[100%]"></div>
          </div>
          <div className="w-full">
            <ul className="flex gap-[20px] justify-center wrap text-[40px] ">
              <NavElement>Path Notes</NavElement>
              <NavElement>Path Notes</NavElement>
              <NavElement>Path Notes</NavElement>
              <NavElement>Path Notes</NavElement>
            </ul>
          </div>
          <div className="w-full flex flex-wrap gap-[20px] justify-center py-[40px]">
            <CardElement
              image="/images/home/background.png"
              tag="Announcement"
              title=" Introducing Check6 Extraction DLC"
              link="/"
            ></CardElement>
            <CardElement
              image="/images/home/background2.png"
              tag="Announcement"
              title=" Introducing Check6 Extraction DLC"
              link="/"
            ></CardElement>
            <CardElement
              image="/images/home/background.png"
              tag="Announcement"
              title=" Introducing Check6 Extraction DLC"
              link="/"
            ></CardElement>
            <CardElement
              image="/images/home/background2.png"
              tag="Announcement"
              title=" Introducing Check6 Extraction DLC"
              link="/"
            ></CardElement>
          </div>
          <div className="flex w-full justify-center">
            <Link
              className="text-[3rem] border-[3px] border-white px-[40px] p-[10px] hover:bg-[#062047] duration-[.2s] text-white"
              href="#"
            >
              LOAD MORE
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home2;
