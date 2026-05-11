import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0d1b2a] py-10 text-center w-full">
      <h2 className="text-white font-bold text-lg mb-6 uppercase">
        BE PART OF THE CHECK6 ROLEPLAY WORLD
      </h2>
      <div className="flex justify-center items-center gap-6 flex-wrap">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/images/icons/instagram.png"
            alt="Instagram"
            width={32}
            height={32}
          />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/images/icons/facebook.png"
            alt="Facebook"
            width={32}
            height={32}
          />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/images/icons/linkedin.png"
            alt="LinkedIn"
            width={32}
            height={32}
          />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
          <Image src="/images/icons/x.png" alt="X" width={32} height={32} />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
          <Image
            src="/images/icons/youtube.png"
            alt="YouTube"
            width={32}
            height={32}
          />
        </a>
        <a href="https://discord.gg" target="_blank" rel="noopener noreferrer">
          <Image
            src="/images/icons/discord.png"
            alt="Discord"
            width={32}
            height={32}
          />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
