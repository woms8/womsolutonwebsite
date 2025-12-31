
'use client';


import Image from "next/image";
import Banner from "../../components/Banner";
import Card from "../../components/Card";
import Faqs from "../../components/Faqs";
import tmsImage from "../../images/tms.png"
import { FaRoute, FaMapMarkerAlt, FaSyncAlt, FaTruck, FaShippingFast, FaUserCog, FaIndustry, FaStore, FaBox, FaPeopleCarry, FaGlobe } from "react-icons/fa";
import { AnimatedSection } from "../../components/AnimatedSection";
import { SeoProps } from "@/app/lib/seo.type";
import { generateSeoMetadata } from "@/app/lib/seo.utils";
import { Key } from "react";
import { IBanner } from "@/app/interfaces/banner";


const faqData = [
  {
    question: "What is a Transport Management System (TMS)?",
    answer:
      "A TMS is software that helps organizations manage and optimize transportation operations.",
  },
  {
    question: "Does TMS support real-time tracking?",
    answer: "Yes, it provides live vehicle and shipment tracking using GPS.",
  },
  {
    question: "Is it suitable for small businesses?",
    answer: "Yes, it is scalable for businesses of all sizes.",
  },
];






export default function TransportLogistics() {

const bannnerData : IBanner={
  imageShow: false,
  formShow: true,
  title:'Transport Management System (TMS) Software – WOM Solutions',
  description:(<>
     <p className="text-sm"> 
              Managing transportation operations becomes complex without the right digital tools. A Transport Management System (TMS) helps businesses plan, execute, and optimize the movement of goods efficiently. <br />
              WOM Solutions' TMS enables route planning, shipment tracking, fleet monitoring, and delivery management to reduce costs and improve operational transparency.
            </p>
  </>),
  buttons:[
     { label: "Live Demo", link: "#", },
     { label: "Get a Quote", link: "#" }
  ]
}
  return (
    <>
   


      {/* Banner with Animation */}
      <AnimatedSection animation="fadeUp" delay={0.3} duration={0.8}>
        <Banner
        {...bannnerData}
        />
      </AnimatedSection>

      {/* Main Content Container */}
      <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* What is TMS Section */}
        <AnimatedSection animation="slideLeft" delay={0.4} duration={0.9}>
          <section className="py-12 md:py-16">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <div className="text-center md:text-left mb-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    What is a Transport Management System (TMS)?
                  </h2>
                  <div className="w-20 h-1 bg-blue-600 mb-6 md:mx-0 mx-auto"></div>
                </div>
                
                <p className="text-lg text-gray-700 mb-4">
                  Transport management system software is a digital platform that helps companies plan, execute and optimize the physical movement of goods.
                </p>
                <p className="text-lg text-gray-700">
                  It includes comprehensive features for route planning, fleet tracking, fuel efficiency optimization, and driver monitoring to streamline your logistics operations.
                </p>
              </div>

              <div className="relative">
                <Image
                  src={tmsImage}
                  alt="Transport Management System Software"
                  className="w-full rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg">
                  <FaTruck className="text-3xl" />
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Features Section */}
        <AnimatedSection animation="slideRight" delay={0.5} duration={0.9}>
          <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white rounded-2xl px-6 md:px-8 mb-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Key Features of TMS Software
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Comprehensive solutions designed to optimize your transportation and logistics operations
              </p>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {features.map((item, index) => (
                <Card
                  key={index}
                  title={item.title}
                  description={item.desc}
                  icon={getFeatureIcon(index)} badge={undefined}                  // className="transform hover:-translate-y-1 transition-transform duration-300"
                  // delay={index * 0.1}
                />
              ))}
            </div>
          </section>
        </AnimatedSection>

        {/* Who Can Use Section */}
        <AnimatedSection animation="slideLeft" delay={0.6} duration={0.9}>
          <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-gray-100 rounded-2xl px-6 md:px-8 mb-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Who Can Use This TMS Software?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Ideal for businesses across various industries looking to optimize their transportation operations
              </p>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {users.map((user, index) => (
                <div 
                  key={index} 
                  className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                >
                  <div className="flex items-start">
                    <div className="bg-blue-100 text-blue-600 rounded-lg p-2 mr-3">
                      {getUserIcon(index)}
                    </div>
                    <p className="font-medium text-gray-800">{user}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>

        {/* Why Choose WOM Solutions */}
        <AnimatedSection animation="fadeUp" delay={0.7} duration={0.9}>
          <section className="py-12 md:py-16">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose WOM Solutions for Transport Management?
              </h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
                <div className="text-blue-600 text-3xl mb-4">
                  <FaShieldAlt className={undefined} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Secure Platform</h3>
                <p className="text-gray-700">
                  Enterprise-grade security with data encryption and secure cloud infrastructure.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
                <div className="text-blue-600 text-3xl mb-4">
                  <FaExpandArrowsAlt className={undefined} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Scalable Solution</h3>
                <p className="text-gray-700">
                  Grow your operations seamlessly with a system that scales with your business needs.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
                <div className="text-blue-600 text-3xl mb-4">
                  <FaHeadset className={undefined} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Reliable Support</h3>
                <p className="text-gray-700">
                  24/7 customer support and continuous system enhancements for optimal performance.
                </p>
              </div>
            </div>
            
            <div className="mt-10 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 text-center">
              <p className="text-xl">
                WOM Solutions provides a secure, scalable, and cloud-based TMS platform designed to meet modern logistics challenges with real-time insights and reliable support.
              </p>
            </div>
          </section>
        </AnimatedSection>

        {/* FAQ Section */}
        <AnimatedSection animation="slideRight" delay={0.8} duration={1.0}>
          <section className="py-12 md:py-16 mb-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Find answers to common questions about our Transport Management System
              </p>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <Faqs faqs={faqData} />
              
              <div className="mt-10 text-center">
                <p className="text-gray-600 mb-6">
                  Have more questions? Our team is here to help you!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="/contact" 
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300 inline-block text-center"
                  >
                    Contact Sales
                  </a>
                  <a 
                    href="#" 
                    className="bg-gray-100 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-300 inline-block text-center"
                  >
                    View Documentation
                  </a>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </div>
    </>
  );
}

// Helper function to get feature icons
function getFeatureIcon(index: number) {
  const icons = [
    FaRoute,           // Route Optimization
    FaMapMarkerAlt,    // Real-Time Tracking
    FaSyncAlt,         // ERP Integration
    FaGlobe,           // Supply Chain Management
    FaShippingFast,    // Delivery Tracking
    FaUserCog          // Driver Management
  ];
  return icons[index] || FaRoute;
}

// Helper function to get user icons
function getUserIcon(index: Key | null | undefined) {
  const icons = [
    <FaTruck key="logistics" />,           // Logistics companies
    <FaTruck key="fleet" />,           // Fleet operators
    <FaIndustry key="manufacturing" />,        // Manufacturing units
    <FaStore key="ecommerce" />,           // E-commerce businesses
    <FaBox key="distributors" />,             // Distributors
    <FaPeopleCarry key="freight" />,     // Freight brokers
    <FaGlobe key="supply" />,           // Supply chain providers
    <FaTruck key="fallback" />            // Fallback
  ];
  const numIndex = typeof index === 'number' ? index : 0;
  return icons[numIndex] || <FaTruck />;
}

// Import additional icons if needed
const FaShieldAlt = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 576 512" width="24" height="24">
    <path d="M256 0c-35.3 0-64 28.7-64 64V192c0 88.4 71.6 160 160 160s160-71.6 160-160V64c0-35.3-28.7-64-64-64H256zM64 160c-35.3 0-64 28.7-64 64V448c0 35.3 28.7 64 64 64H352c35.3 0 64-28.7 64-64V224c0-35.3-28.7-64-64-64H64zm160 32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/>
  </svg>
);

const FaExpandArrowsAlt = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 448 512" width="24" height="24">
    <path d="M448 344v112a23.94 23.94 0 0 1-24 24H312c-21.39 0-32.09-25.9-17-41l36.2-36.2L224 295.6 116.77 402.9 153 439c15.09 15.1 4.39 41-17 41H24a23.94 23.94 0 0 1-24-24V344c0-21.4 25.89-32.1 41-17l36.19 36.2L184.46 256 77.18 148.7 41 185c-15.1 15.1-41 4.4-41-17V56a23.94 23.94 0 0 1 24-24h112c21.39 0 32.09 25.9 17 41l-36.2 36.2L224 216.4l107.23-107.3L295 73c-15.09-15.1-4.39-41 17-41h112a23.94 23.94 0 0 1 24 24v112c0 21.4-25.89 32.1-41 17l-36.19-36.2L263.54 256l107.28 107.3L407 327.1c15.1-15.2 41-4.5 41 16.9z"/>
  </svg>
);

const FaHeadset = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 512 512" width="24" height="24">
    <path d="M256 48C141.1 48 48 141.1 48 256v40c0 13.3-10.7 24-24 24s-24-10.7-24-24v-40C0 114.6 114.6 0 256 0s256 114.6 256 256v128c0 53-43 96-96 96h-80c-35.3 0-64-28.7-64-64v-64c0-35.3 28.7-64 64-64h80c17.7 0 32-14.3 32-32v-32c0-114.9-93.1-208-208-208zM144 208h16c17.7 0 32 14.3 32 32v112c0 17.7-14.3 32-32 32h-16c-35.3 0-64-28.7-64-64v-48c0-35.3 28.7-64 64-64zm224 0c35.3 0 64 28.7 64 64v48c0 35.3-28.7 64-64 64h-16c-17.7 0-32-14.3-32-32V240c0-17.7 14.3-32 32-32h16z"/>
  </svg>
);

const features = [
  {
    title: "Route Optimization",
    desc: "Identifies the most efficient routes considering traffic, distance, and fuel consumption to minimize costs.",
  },
  {
    title: "Real-Time Shipment Tracking",
    desc: "Track vehicles and shipments live using GPS with real-time updates and notifications.",
  },
  {
    title: "ERP, WMS & CRM Integration",
    desc: "Seamless integration with enterprise systems for unified data flow and process automation.",
  },
  {
    title: "Supply Chain Management",
    desc: "Improve coordination, demand planning, and inventory management across your supply chain.",
  },
  {
    title: "Delivery Tracking Software",
    desc: "Provide customers with accurate delivery ETAs and real-time shipment status updates.",
  },
  {
    title: "Driver & Vehicle Management",
    desc: "Monitor driver behavior, track vehicle maintenance, and optimize fleet utilization.",
  },
];

const users = [
  "Logistics and transport companies",
  "Fleet operators",
  "Manufacturing units",
  "E-commerce businesses",
  "Distributors and wholesalers",
  "Freight brokers",
  "Supply chain service providers",
  "Warehousing companies"
];