import React from "react";
import { FaLightbulb, FaInfoCircle, FaQuestionCircle, FaStar, FaRocket } from "react-icons/fa";

export default function WhatisBanner({ 
  title, 
  description, 
  py = "py-12 md:py-16", 
  icon = null,
  gradient = "from-blue-50 to-blue-100",
  variant = "default"
}) {
  
  // Get appropriate icon based on title or variant
  const getIcon = () => {
    if (icon) return icon;
    
    const titleLower = title.toLowerCase();
    if (titleLower.includes('mission')) return <FaRocket className="text-3xl md:text-4xl" />;
    if (titleLower.includes('vision')) return <FaStar className="text-3xl md:text-4xl" />;
    if (titleLower.includes('what is') || titleLower.includes('what are')) return <FaInfoCircle className="text-3xl md:text-4xl" />;
    if (titleLower.includes('why') || titleLower.includes('benefit')) return <FaLightbulb className="text-3xl md:text-4xl" />;
    return <FaQuestionCircle className="text-3xl md:text-4xl" />;
  };

  // Gradient variations
  const gradientMap = {
    default: "from-blue-50 to-blue-100",
    blue: "from-blue-50 to-blue-100",
    light: "from-gray-50 to-blue-50",
    dark: "from-blue-100 to-blue-200",
    gradient1: "from-blue-50 via-white to-blue-50",
    gradient2: "from-blue-50/80 via-white/80 to-blue-100/80"
  };

  const selectedGradient = gradientMap[gradient] || gradientMap.default;

  return (
    <section className={`bg-gradient-to-r ${selectedGradient} ${py}`}>
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        {/* Banner Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 relative overflow-hidden">
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full -translate-y-12 translate-x-12"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-blue-100 rounded-full translate-y-8 -translate-x-8"></div>
          
          {/* Content container */}
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              {/* Icon/Decoration */}
              <div className="flex-shrink-0">
                <div className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                  {getIcon()}
                </div>
              </div>
              
              {/* Text Content */}
              <div className="flex-1">
                {/* Title with decorative underline */}
                <div className="mb-6">
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                    {title}
                  </h1>
                  <div className="w-16 h-1 bg-blue-600 rounded-full mb-6"></div>
                </div>
                
                {/* Description */}
                <div className="prose prose-lg max-w-none">
                  <div className="text-gray-700 text-base md:text-lg leading-relaxed space-y-4">
                    {typeof description === 'string' ? (
                      <p className="text-gray-700">{description}</p>
                    ) : (
                      description
                    )}
                  </div>
                </div>
                
                {/* Optional decorative element */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                      </svg>
                      WOM Solutions
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating elements for visual interest */}
          <div className="absolute -bottom-2 -right-2 w-20 h-20 border-4 border-blue-200 rounded-full opacity-20"></div>
          <div className="absolute top-1/4 -left-4 w-12 h-12 border-2 border-blue-300 rounded-full opacity-30"></div>
        </div>
        
        {/* Optional stats or additional info section */}
        {(variant === "withStats" || variant === "enhanced") && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">99%</div>
              <div className="text-sm text-gray-600">Customer Satisfaction</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">Businesses Served</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
              <div className="text-sm text-gray-600">Support Available</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}