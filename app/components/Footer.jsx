"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { menuItems } from "../data/menu";
import womImage from "../images/womimage.jpeg";

const RESOURCES = [
  "Whitepapers",
  "Case Studies",
  "Infographics",
  "E-books",
  "Blogs",
  "Events & Webinars",
  "Videos",
  "API Reference Docs",
  "Glossary",
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "100px" }
    );

    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.08)_0%,transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex gap-6">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={womImage}
                  alt="WOM Solutions"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  WOM Solutions
                </h2>
                <p className="text-slate-400">
                  Transport & Logistics Software
                </p>
              </div>
            </div>

            <p className="text-slate-400 max-w-md">
              Empowering logistics, warehouse & enterprise operations with
              intelligent software solutions.
            </p>
          </div>

          {/* Footer Links */}
          {[
            {
              title: "Services",
              items:
                menuItems.find((m) => m.label === "Services")?.submenu || [],
            },
            {
              title: "Industries",
              items:
                menuItems.find((m) => m.label === "Industries")?.submenu || [],
            },
            { title: "Resources", items: RESOURCES },
          ].map((col, i) => (
            <div key={i}>
              <h3 className="text-white font-semibold mb-4">{col.title}</h3>
              <ul className="space-y-2">
                {col.items.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.href || item.path || "#"}
                      className="text-slate-400 hover:text-blue-400 transition"
                    >
                      {item.name || item.label || item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-gray-800 pt-8">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} WOM Solutions. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-slate-400 hover:text-blue-400"
                >
                  {item}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
