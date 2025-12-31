'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import Form from "./Form.jsx";
import RequestDemoSection from "./RequestDemoSection.jsx";
import { IBanner, Particle } from "@/app/interfaces/banner.js";


export default function Banner({
  title,
  description,
  formShow = false,
  imageShow = true,
  buttons = [
    {
      label: '',
      link: '',
    },
  ],
  image
}: IBanner) {

const [particles, setParticles] = useState<Particle[]>([]);

useEffect(() => {
  const generated = Array.from({ length: 20 }, () => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${3 + Math.random() * 5}s`,
  }));

  setParticles(generated);
}, []);


  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);


  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (

    <>

      <section className="relative min-h-[85vh] bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 overflow-hidden">

        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-indigo-800/80 to-purple-900/90">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,119,198,0.2),transparent_50%)]"></div>
        </div>

        {/* Animated Geometric Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Main Content - 65% Left, 35% Right */}
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-[85vh]">
          <div className="flex flex-col lg:flex-row items-center w-full gap-8 lg:gap-12">

            {/* Left Side - 65% width */}
            <div className={`w-full lg:w-[65%] space-y-4 lg:space-y-6 transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}>
              {/* Title with Gradient */}
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-3xl lg:text-3xl xl:text-3xl font-bold tracking-tight leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {title}
                  </span>
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-3xl">
                  {description}
                </p>
              </div>

              {/* Buttons */}
              {buttons.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {buttons.map((btn, index) => (
                    <a
                      key={index}
                      href={btn.link}
                      className={`group relative px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 transform hover:-translate-y-0.5 ${btn.type === "secondary"
                          ? "bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 hover:border-white/30 hover:shadow-lg hover:shadow-white/20"
                          : "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-lg hover:shadow-xl hover:shadow-blue-500/30"
                        }`}
                    >
                      <span className="relative z-10 flex items-center gap-1.5">
                        {btn.label}
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -skew-x-12"></div>
                    </a>
                  ))}
                </div>
              )}

              {/* Stats/Counter */}
              <div className="grid grid-cols-3 gap-3 pt-4 max-w-md">
                {[
                  { label: "Happy Clients", value: "10K+" },
                  { label: "Projects", value: "500+" },
                  { label: "Success Rate", value: "99%" }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-white/70 text-xs sm:text-sm mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Additional Content Space */}
              <div className="pt-4 space-y-2">
                <div className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                  <span className="text-sm">Real-time tracking & analytics</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  <span className="text-sm">Cloud-based solutions</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                  <span className="text-sm">24/7 customer support</span>
                </div>
              </div>
            </div>

            {/* Right Side - 35% width */}
            {(imageShow || formShow) && (
              <div className={`w-full lg:w-[35%] relative transition-all duration-1000 delay-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}>
                {/* Image Container with Glass Effect */}
                {imageShow && image && (
                  <div className="relative h-[420px] w-full overflow-hidden rounded-xl group">
      {typeof image === "string" ? (
        <img
          src={image}
          alt={title || "Banner image"}
          className="w-full h-full object-cover"
        />
      ) : (
        <Image
          src={image}
          alt={title || "Banner image"}
          fill
          priority
          className="object-cover"
        />
      )}

</div>

                )}

                {/* Form Container */}
                {formShow && (
                  <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 sm:p-6 shadow-xl">
                    <div className="absolute -top-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </div>
                    <Form />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Curve Animation Bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-10">

          {/* Main Curved Wave */}
          <div className="relative h-24 overflow-hidden">
            <svg
              className="absolute bottom-0 w-full h-full animate-waveFlow"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                fill="url(#gradient1)"
                className="opacity-60"
              />
              <path
                d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35,6.36,119.13-4.36,50-14.19,92.18-52.9,116-103.45V0Z"
                fill="url(#gradient2)"
                className="opacity-40"
              />
              <path
                d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                fill="url(#gradient3)"
                className="opacity-20"
              />
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Floating Circles Animation */}
          {/* <div className="absolute bottom-0 left-0 right-0 h-20 overflow-hidden">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full animate-circleFloat"
                style={{
                  width: `${20 + Math.random() * 40}px`,
                  height: `${20 + Math.random() * 40}px`,
                  background: `radial-gradient(circle, ${i % 3 === 0
                      ? 'rgba(6, 182, 212, 0.3)'
                      : i % 3 === 1
                        ? 'rgba(59, 130, 246, 0.3)'
                        : 'rgba(139, 92, 246, 0.3)'
                    }, transparent 70%)`,
                  left: `${(i * 12.5)}%`,
                  bottom: '10px',
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${15 + Math.random() * 10}s`,
                }}
              />
            ))}
          </div> */}

          <div className="absolute inset-0">
  {particles.map((p, i) => (
    <div
      key={i}
      className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
      style={{
        left: p.left,
        top: p.top,
        animationDelay: p.delay,
        animationDuration: p.duration,
      }}
    />
  ))}
</div>


          {/* Gradient Fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-blue-900 to-transparent"></div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/60 text-xs font-medium tracking-wider animate-pulse">SCROLL</span>
            <div className="relative">
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full mt-2 animate-scrollBounce"></div>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 w-6 h-10 rounded-full bg-blue-400/20 blur-md animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Inline Styles for Curve Animations */}
        <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px); 
          }
          50% { 
            transform: translateY(-20px); 
          }
        }
        
        @keyframes waveFlow {
          0% {
            transform: translateX(0) translateY(0);
          }
          25% {
            transform: translateX(-5%) translateY(5px);
          }
          50% {
            transform: translateX(-10%) translateY(0);
          }
          75% {
            transform: translateX(-5%) translateY(-5px);
          }
          100% {
            transform: translateX(0) translateY(0);
          }
        }
        
        @keyframes circleFloat {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-15px) translateX(10px) scale(1.1);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-30px) translateX(0) scale(1);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-15px) translateX(-10px) scale(0.9);
            opacity: 0.5;
          }
        }
        
        @keyframes scrollBounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-waveFlow {
          animation: waveFlow 20s ease-in-out infinite;
        }
        
        .animate-circleFloat {
          animation: circleFloat linear infinite;
        }
        
        .animate-scrollBounce {
          animation: scrollBounce 2s infinite;
        }
      `}</style>
      </section>

      <RequestDemoSection />

    </>
  );
}