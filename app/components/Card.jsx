import React from "react";

export default function Card({ title, description, icon: Icon, badge, variant = "default" }) {
  // Variant configurations
  const variants = {
    default: {
      gradient: "from-blue-500 via-indigo-500 to-purple-500",
      hoverGradient: "from-blue-600 via-indigo-600 to-purple-600",
      lightGradient: "from-blue-100/20 via-indigo-100/20 to-purple-100/20",
      border: "border-blue-100",
      text: "text-blue-600"
    },
    green: {
      gradient: "from-emerald-500 via-teal-500 to-cyan-500",
      hoverGradient: "from-emerald-600 via-teal-600 to-cyan-600",
      lightGradient: "from-emerald-100/20 via-teal-100/20 to-cyan-100/20",
      border: "border-emerald-100",
      text: "text-emerald-600"
    },
    orange: {
      gradient: "from-orange-500 via-amber-500 to-yellow-500",
      hoverGradient: "from-orange-600 via-amber-600 to-yellow-600",
      lightGradient: "from-orange-100/20 via-amber-100/20 to-yellow-100/20",
      border: "border-orange-100",
      text: "text-orange-600"
    },
    pink: {
      gradient: "from-pink-500 via-rose-500 to-fuchsia-500",
      hoverGradient: "from-pink-600 via-rose-600 to-fuchsia-600",
      lightGradient: "from-pink-100/20 via-rose-100/20 to-fuchsia-100/20",
      border: "border-pink-100",
      text: "text-pink-600"
    }
  };

  const colors = variants[variant] || variants.default;

  return (
    <div className="group relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 pt-14 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 cursor-pointer overflow-hidden">
      
      {/* Animated Background Glow */}
      <div className="absolute inset-0 rounded-3xl">
        {/* Base gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${colors.lightGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
        
        {/* Moving gradient */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-5 transition-all duration-1000`}
          style={{
            backgroundSize: '200% 200%',
            animation: 'gradientMove 8s ease infinite'
          }}
        ></div>
        
        {/* Floating particles background */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-1000">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 rounded-full bg-gradient-to-br from-blue-400/30 to-purple-400/30 blur-sm"
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${15 + (i * 10)}%`,
                animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Neon Border Effect */}
      <div className="absolute inset-0 rounded-3xl p-[2px]">
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-all duration-700 blur-sm`}></div>
        <div className="absolute inset-0 rounded-3xl bg-white"></div>
      </div>

      {/* Icon with 3D Floating Effect */}
      {Icon && (
        <div className="relative mb-8">
          <div 
            className={`absolute -top-14 left-0 w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br ${colors.gradient} shadow-2xl shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-700 group-hover:scale-110 group-hover:rotate-6`}
          >
            <Icon className="text-white text-3xl" />
          </div>
          
          {/* Icon Reflection */}
          <div className="absolute -top-14 left-0 w-20 h-20 rounded-2xl bg-gradient-to-t from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          {/* Icon Shadow */}
          <div 
            className={`absolute -top-14 left-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-30 blur-xl transition-all duration-700`}
          ></div>
        </div>
      )}

      {/* Premium Badge */}
      {badge && (
        <div className="absolute top-4 right-4 z-10">
          <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-white to-white/90 ${colors.text} shadow-lg border border-white/50 backdrop-blur-sm`}>
            {badge}
          </span>
        </div>
      )}

      {/* Content Container */}
      <div className="relative space-y-5">
        {/* Title with gradient text and underline */}
        <div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-700 group-hover:via-indigo-700 group-hover:to-purple-700 transition-all duration-500">
            {title}
          </h3>
          <div className="w-0 group-hover:w-16 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 mt-2 rounded-full"></div>
        </div>

        {/* Description with animated text */}
        <p className="text-slate-600 leading-relaxed text-base group-hover:text-slate-700 transition-colors duration-500 line-clamp-3">
          {description}
        </p>

        {/* Interactive CTA Button */}
        <div className="pt-6">
          <button className="group/btn relative inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-gradient-to-r from-slate-100 to-slate-50 hover:from-blue-50 hover:to-indigo-50 transition-all duration-500 shadow-sm hover:shadow-md border border-slate-200/50 hover:border-blue-200/50">
            <span className="font-medium text-slate-700 group-hover/btn:text-blue-700 transition-colors duration-500">
              Learn more
            </span>
            <svg 
              className="w-4 h-4 text-slate-500 group-hover/btn:text-blue-500 group-hover/btn:translate-x-1 transition-all duration-500" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            
            {/* Button glow effect */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/0 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 -skew-x-12"></div>
          </button>
        </div>
      </div>

      {/* Corner Accents */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full bg-gradient-to-br ${colors.gradient} opacity-70`}
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>
      </div>

      {/* Hover Particles */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + i * 12}%`,
              animation: `sparkle 2s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br from-blue-400/5 to-purple-400/5 blur-xl group-hover:blur-2xl transition-all duration-1000"></div>
      <div className="absolute -top-8 -left-8 w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400/5 to-pink-400/5 blur-xl group-hover:blur-2xl transition-all duration-1000"></div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: translateY(0) scale(0) rotate(0deg);
            box-shadow: 0 0 0 rgba(255, 255, 255, 0);
          }
          50% {
            opacity: 1;
            transform: translateY(-10px) scale(1.5) rotate(180deg);
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
          }
        }
        
        @keyframes gradientMove {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          33% {
            transform: translateY(-10px) translateX(5px);
          }
          66% {
            transform: translateY(5px) translateX(-5px);
          }
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}