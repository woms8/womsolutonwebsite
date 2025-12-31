"use client";


import Link from "next/link";
import Banner from "@/app/components/Banner";
import { AnimatedSection } from "@/app/components/AnimatedSection";

import truck from "@/app/images/truck.jpg";
import {IBanner} from '@/app/interfaces/banner'

import {
  FaTruck,
  FaRoute,
  FaDatabase,
  FaMapMarkerAlt,
  FaCogs,
  FaChartLine,
  FaCloud,
  FaShieldAlt,
  FaHeadset,
  FaMobileAlt,
} from "react-icons/fa";
import { label } from "framer-motion/client";

/* ---------------- SEO ---------------- */
 const metadata = {
  title: "Home | Logistics ERP Software",
  description:
    "All-in-one logistics, transport and warehouse management software.",
  keywords: ["logistics software", "TMS", "WMS", "ERP"],
  alternates: {
    canonical: "https://yourdomain.com/",
  },
};

/* ---------------- PAGE ---------------- */
export default function HomePage() {
  const servicesList = [
    {
      title: "Transport Management System (TMS)",
      description:
        "Optimize dispatch, tracking, billing, and reporting from a single dashboard.",
      icon: <FaTruck className="text-blue-500" size={24} />,
      link: "/services/transport-logistics",
    },
    {
      title: "Fleet Management Software",
      description:
        "Monitor vehicle performance, fuel usage, driver behavior, and maintenance.",
      icon: <FaRoute className="text-green-500" size={24} />,
      link: "/services/fleet-management",
    },
    {
      title: "ERP for Logistics",
      description:
        "Integrated ERP solutions to manage operations, finance, inventory, and compliance.",
      icon: <FaDatabase className="text-purple-500" size={24} />,
      link: "/services/erp-software",
    },
    {
      title: "Real-Time Tracking & Analytics",
      description:
        "Gain full visibility into shipments with live GPS tracking and actionable insights.",
      icon: <FaMapMarkerAlt className="text-red-500" size={24} />,
      link: "/services/real-time-gps-tracking",
    },
    {
      title: "Custom Software Development",
      description:
        "Tailor-made logistics and transport software built for your unique business needs.",
      icon: <FaCogs className="text-yellow-500" size={24} />,
      link: "/services/custom-software",
    },
  ];

  const industries = [
    "Logistics & Transportation",
    "Supply Chain & Warehousing",
    "E-commerce & Retail",
    "Manufacturing",
    "FMCG & Distribution",
  ];

  const faqs = [
    {
      question: "What types of Transport Software Solutions are available?",
      answer:
        "Transport software includes TMS, Fleet Management, Logistics ERP, GPS Tracking, Billing & Custom Solutions.",
    },
    {
      question: "Who should use Transport Management Software?",
      answer:
        "Transporters, logistics companies, fleet owners, manufacturers, distributors, and e-commerce businesses.",
    },
    {
      question: "Is Transport Software cloud-based?",
      answer:
        "Yes, modern transport software is cloud-based and accessible from anywhere securely.",
    },
  ];

 const bannerData:IBanner={
   title: "Best Transport Software Company in Delhi",
   description: "Cutting-edge transportation and logistics solutions that streamline operations and maximize efficiency.",
   image: truck,
   imageShow: true,
   formShow: false,
   buttons:[
    {
      label:'Explore Services',
      link:''
    }
   ]
 }

  return (
    <>
      {/* -------- Banner -------- */}
      <AnimatedSection animation="fadeUp">
        <Banner {...bannerData}      
        />
      </AnimatedSection>

      {/* -------- Content -------- */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">

          {/* Why Choose Us */}
          <div className="max-w-6xl mx-auto mb-16 text-center">
            <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              {[
                { icon: <FaChartLine />, text: "Real-time analytics" },
                { icon: <FaCloud />, text: "Cloud-based solutions" },
                { icon: <FaShieldAlt />, text: "Secure & scalable" },
                { icon: <FaHeadset />, text: "24/7 Support" },
                { icon: <FaMobileAlt />, text: "Mobile-friendly" },
                { icon: <FaRoute />, text: "Smart routing" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white p-4 rounded-xl shadow"
                >
                  <div className="w-10 h-10 bg-blue-50 flex items-center justify-center rounded-full text-blue-600">
                    {item.icon}
                  </div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="max-w-6xl mx-auto mb-16">
            <h3 className="text-3xl font-bold text-center mb-10">
              Our Services
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {servicesList.map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                >
                  <div className="flex items-center gap-3 mb-4">
                    {service.icon}
                    <h4 className="font-bold text-lg">{service.title}</h4>
                  </div>

                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>

                  <Link
                    href={service.link}
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    Learn More →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Industries */}
          <div className="max-w-6xl mx-auto mb-16 bg-blue-50 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-center mb-8">
              Industries We Serve
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
              {industries.map((item, i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-xl text-center font-medium"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-10">
              Frequently Asked Questions
            </h3>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="bg-white border rounded-xl p-6"
                >
                  <summary className="font-semibold cursor-pointer">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-gray-700">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
