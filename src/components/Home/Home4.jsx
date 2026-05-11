import React from "react";
import Image from "next/image";

const Home4 = ({ refProp }) => {
  return (
    <div
      ref={refProp}
      className="flex justify-center md:justify-start items-start md:items-center min-h-screen gap-16"
    >
      <main className="relative min-h-screen w-full flex flex-col gap-[32px] items-center sm:items-start justify-start py-[40px] ">
        <div className="absolute right-4 top-4 z-1 opacity-[0.3]">
          <Image src="/images/logo.png" width={252} height={237} alt="K6R" />
        </div>
        <Image
          src="/images/home/background4.png"
          alt="background"
          fill
          className="object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />
        <Image
          src="/images/home/background4_l1.png"
          alt="background"
          fill
          className="lights1 object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />
        <Image
          src="/images/home/background4_l2.png"
          alt="background"
          fill
          className="lights2 object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />
        <Image
          src="/images/home/background4_l3.png"
          alt="background"
          fill
          className="lights3 object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />

        <Image
          src="/images/home/background4_f2.png"
          alt="background"
          fill
          className="lights2 object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />
        <Image
          src="/images/home/background4_floor3.png"
          alt="background"
          fill
          className="lights3 object-cover -z-10 mask-t-from-85% mask-t-to-100% mask-b-from-85% mask-b-to-100%"
          priority
        />
      </main>
    </div>
  );
};

export default Home4;
