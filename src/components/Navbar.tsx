"use client";

import Link from "next/link";
import Image from "next/image";
import { ReactNode, useEffect, useRef, useState } from "react";
import { HiUsers, HiMenu, HiX } from "react-icons/hi";

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export const NavLink = ({ href, children }: NavLinkProps) => (
  <Link
    href={href}
    className=" hover:text-blue-500 transition-colors duration-200 text-[18px] "
  >
    {children}
  </Link>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navBar = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (navBar.current && currentScrollY > 0) {
        navBar.current.style.background = "#00000055";
      } else if (navBar.current) {
        navBar.current.style.background = "transparent";
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      ref={navBar}
      className="fixed w-full md:flex md:justify-between bg-[#10101000] border-b border-white sm:px-2 lg:px-15 py-4 text-white z-100 duration-[.2s]"
    >
      <div className="flex justify-between items-center px-2 sm:px-auto">
        <Link href="/">
          <Image src="/images/logo.png" width={54} height={50} alt="K6R" />
        </Link>

        {/* Botón hamburguesa visible solo en móviles */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Menú principal */}
      <ul
        className={`flex flex-col md:flex-row items-center gap-4 ls:gap-[15px] lg:gap-[40px] mt-4 md:mt-0 transition-all duration-300  bg-[#101010FF] md:bg-[#10101000] ${
          isOpen ? "block" : "hidden"
        } md:flex`}
      >
        <li>
          <NavLink href="/">HOME</NavLink>
        </li>
        <li>
          <NavLink href="/news">NEWS</NavLink>
        </li>
        <li>
          <NavLink href="/rules">RULES</NavLink>
        </li>
        <li>
          <NavLink href="/store">STORE</NavLink>
        </li>
        <li>
          <NavLink href="/contact">CONTACT</NavLink>
        </li>

        <button className="bg-white hover:bg-[#002B6A] text-[#002B6A] hover:text-white w-full sm:w-[150px] lg:w-[219px] h-[54px] text-[18px] sm:text-[14px] py-[5px] rounded-[7px] duration-[.3s] cursor-pointer">
          JOIN THE COMMUNITY
        </button>

        <div className="flex items-center gap-2">
          <p className="text-[25px]">7411</p>
          <HiUsers className="w-[40px] h-[28px]" />
          <p className="text-[14px] whitespace-nowrap">TOTAL ONLINE</p>
        </div>
      </ul>
    </nav>
  );
};

export default Navbar;
