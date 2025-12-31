"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

import NavMenu from "./NavMenu";
import { menuItems } from "../data/menu";
import womImage from "../images/womimage.jpeg";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /* Scroll effect */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHomeClick = () => {
    router.push("/");
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-slate-100/50"
            : "bg-white/90 backdrop-blur-lg border-b border-slate-100/30"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 lg:py-4">
            {/* ================= LOGO ================= */}
            <div className="flex items-center gap-3">
              <div
                onClick={handleHomeClick}
                className="relative w-10 h-10 lg:w-12 lg:h-12 rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              >
                <Image
                  src={womImage}
                  alt="WOM Solutions Logo"
                  fill
                  priority
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="flex flex-col">
                <span
                  onClick={handleHomeClick}
                  className="text-lg lg:text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
                >
                  WOM Solutions
                </span>
                <span className="text-xs text-slate-500">
                  Logistics Intelligence
                </span>
              </div>
            </div>

            {/* ================= DESKTOP MENU ================= */}
            <div className="hidden lg:flex">
              <NavMenu items={menuItems} />
            </div>

            {/* ================= DESKTOP CTA ================= */}
            <div className="hidden lg:block">
              <Link
                href="https://docs.google.com/forms/d/e/1FAIpQLSeesnh3XqK_ytdp_ZhYIptn2QxLB-dkmf7K8AflEhvBN6QVVA/viewform"
                target="_blank"
              >
                <button className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:shadow-xl transition-all">
                  Schedule Demo →
                </button>
              </Link>
            </div>

            {/* ================= MOBILE TOGGLE ================= */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className="w-6 h-5 relative">
                <span
                  className={`absolute left-0 w-6 h-0.5 bg-slate-700 transition-all ${
                    isMobileMenuOpen ? "rotate-45 top-2" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 w-6 h-0.5 bg-slate-700 top-2 transition ${
                    isMobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 w-6 h-0.5 bg-slate-700 transition-all ${
                    isMobileMenuOpen ? "-rotate-45 top-2" : "top-4"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* ================= MOBILE MENU ================= */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 py-4 space-y-2">
            {menuItems.map((item, index) => {
              const hasLink = typeof item.path === "string";

              return hasLink ? (
                <Link
                  key={index}
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl transition ${
                    pathname === item.path
                      ? "bg-blue-50 text-blue-600 font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <div
                  key={index}
                  className="px-4 py-3 rounded-xl font-medium text-slate-500 cursor-default"
                >
                  {item.label}
                </div>
              );
            })}

            {/* MOBILE CTA */}
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSeesnh3XqK_ytdp_ZhYIptn2QxLB-dkmf7K8AflEhvBN6QVVA/viewform"
              target="_blank"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <button className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold">
                Schedule Demo
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20" />
    </>
  );
}
