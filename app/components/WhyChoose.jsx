import React from "react";
import { FaCheckCircle, FaArrowRight, FaStar, FaMagic } from "react-icons/fa";

export default function WhyChoose({ 
  title, 
  subtitle, 
  features, 
  bgColor = "bg-gray-50",
  textColor = "text-gray-800",
  accentColor = "blue",
  showDivider = true,
  showCTAs = false,
  variant = "default"
}) {
  
  // Color schemes
  const colorSchemes = {
    blue: {
      accent: "text-blue-600",
      bgAccent: "bg-blue-50",
      borderAccent: "border-blue-200",
      gradient: "from-blue-500 to-blue-600",
      button: "bg-blue-600 hover:bg-blue-700"
    },
    green: {
      accent: "text-green-600",
      bgAccent: "bg-green-50",
      borderAccent: "border-green-200",
      gradient: "from-green-500 to-green-600",
      button: "bg-green-600 hover:bg-green-700"
    },
    purple: {
      accent: "text-purple-600",
      bgAccent: "bg-purple-50",
      borderAccent: "border-purple-200",
      gradient: "from-purple-500 to-purple-600",
      button: "bg-purple-600 hover:bg-purple-700"
    },
    orange: {
      accent: "text-orange-600",
      bgAccent: "bg-orange-50",
      borderAccent: "border-orange-200",
      gradient: "from-orange-500 to-orange-600",
      button: "bg-orange-600 hover:bg-orange-700"
    }
  };

  const colors = colorSchemes[accentColor] || colorSchemes.blue;

  // Variants
  const variants = {
    default: "py-16 md:py-20",
    compact: "py-12 md:py-16",
    spacious: "py-20 md:py-24",
    hero: "py-24 md:py-32"
  };

  const paddingClass = variants[variant] || variants.default;

  return (
    <section className={`${bgColor} ${paddingClass} relative overflow-hidden`}>
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-30"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-blue-100/20 to-purple-100/20 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-blue-100/20 to-cyan-100/20 blur-3xl"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          {/* Decorative element */}
          <div className="flex justify-center mb-6">
            <div className={`w-16 h-1 ${colors.bgAccent} rounded-full mb-1`}></div>
            <div className={`w-12 h-1 ${colors.bgAccent} rounded-full mx-2`}></div>
            <div className={`w-8 h-1 ${colors.bgAccent} rounded-full`}></div>
          </div>
          
          {/* Title */}
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 ${textColor} leading-tight`}>
            {title}
          </h2>
          
          {/* Subtitle with decorative elements */}
          {subtitle && (
            <div className="relative">
              <div className={`absolute -left-4 top-1/2 transform -translate-y-1/2 ${colors.accent} opacity-50`}>
                <FaMagic className="text-xl" />
              </div>
              <p className={`text-lg md:text-xl text-gray-600 mb-8 px-8 leading-relaxed`}>
                {subtitle}
              </p>
              <div className={`absolute -right-4 top-1/2 transform -translate-y-1/2 ${colors.accent} opacity-50`}>
                <FaMagic className="text-xl" />
              </div>
            </div>
          )}
          
          {/* Divider */}
          {showDivider && (
            <div className="flex justify-center mb-12">
              <div className={`w-24 h-1 bg-gradient-to-r ${colors.gradient} rounded-full`}></div>
            </div>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card with hover effects */}
              <div className="h-full bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-blue-200 relative overflow-hidden">
                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 ${colors.bgAccent} rounded-full -translate-y-12 translate-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Number badge */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-lg">
                  {index + 1}
                </div>
                
                {/* Icon container */}
                <div className="mb-6 relative z-10">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colors.bgAccent} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`${colors.accent} text-2xl`}>
                      {feature.icon || <FaCheckCircle />}
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-700 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  
                  {/* Learn more indicator */}
                  <div className="flex items-center text-sm font-medium text-gray-500 group-hover:text-blue-600 transition-colors duration-300">
                    <span>Learn more</span>
                    <FaArrowRight className="ml-2 text-xs group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
                
                {/* Hover indicator line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA Section */}
        {showCTAs && (
          <div className="mt-20 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-6">
              <button className={`${colors.button} text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3`}>
                <span>Get Started Today</span>
                <FaArrowRight className="text-sm" />
              </button>
              <button className="bg-white text-gray-800 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-300">
                View All Features
              </button>
            </div>
          </div>
        )}

        {/* Bottom decorative element */}
        <div className="mt-16 flex justify-center">
          <div className="flex space-x-3">
            <div className={`w-3 h-3 rounded-full ${colors.bgAccent}`}></div>
            <div className={`w-3 h-3 rounded-full ${colors.bgAccent}`}></div>
            <div className={`w-3 h-3 rounded-full ${colors.bgAccent}`}></div>
            <div className={`w-3 h-3 rounded-full ${colors.bgAccent}`}></div>
          </div>
        </div>
      </div>
    </section>
  );
}