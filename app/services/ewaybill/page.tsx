'use client';

import Image from "next/image";
import Banner from "@/app/components/Banner";
import Card from "@/app/components/Card";
import Faqs from "@/app/components/Faqs";

import { AnimatedSection } from "../../components/AnimatedSection";
import { IBanner } from "@/app/interfaces/banner";
import {
  FaFileInvoice,
  FaSearch,
  FaTruck,
  FaClock,
  FaSyncAlt,
  FaChartBar,
  FaIndustry,
  FaStore,
  FaBox,
  FaPeopleCarry,
  FaGlobe
} from "react-icons/fa";

const bannerData: IBanner = {
  imageShow: true,
  formShow: false,
 
  title: "E-Way Bill Management Software – WOM Solutions",
  description: (
    <>
      <p className="text-sm">
        Managing E-Way Bills manually is time-consuming and error-prone.
        WOM Solutions’ E-Way Bill Management Software helps businesses
        create, manage, and track E-Way Bills easily through a centralized platform,
        ensuring compliance and smooth movement of goods.
      </p>
    </>
  ),
  buttons: [
    { label: "Get In Touch", link: "/contact" },
    { label: "Request Demo", link: "/request-demo" }
  ]
};

const faqData = [
  {
    question: "What is E-Way Bill Management Software?",
    answer:
      "It is a digital system used to generate, manage, update, and track E-Way Bills required for transportation of goods."
  },
  {
    question: "Can I fetch E-Way Bills from the government portal?",
    answer:
      "Yes, WOM Solutions allows automatic fetching of E-Way Bills directly from the government portal."
  },
  {
    question: "Can vehicle and transporter details be updated?",
    answer:
      "Yes, vehicle numbers, transporter information, and bill validity can be updated in real time."
  }
];

export default function EWayBillManagement() {
  return (
    <>
      <AnimatedSection animation="fadeUp" delay={0.3}>
        <Banner {...bannerData} />
      </AnimatedSection>

      <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">

        {/* What is E-Way Bill */}
        <AnimatedSection animation="slideLeft" delay={0.4}>
          <section className="py-12 md:py-16">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  What is E-Way Bill Management?
                </h2>
                <div className="w-20 h-1 bg-blue-600 mb-6"></div>
                <p className="text-lg text-gray-700 mb-4">
                  E-Way Bill Management is a digital process that helps businesses
                  generate, update, and monitor E-Way Bills required for
                  transportation of goods.
                </p>
                <p className="text-lg text-gray-700">
                  WOM Solutions provides complete visibility into E-Way Bills
                  linked with vehicles, transporters, and shipments.
                </p>
              </div>

              {/* <Image
                src={ewayImage}
                alt="E-Way Bill Management Software"
                className="rounded-2xl shadow-xl"
              /> */}
            </div>
          </section>
        </AnimatedSection>

        {/* Features */}
        <AnimatedSection animation="slideRight" delay={0.5}>
          <section className="py-12 md:py-16 bg-gray-50 rounded-2xl px-6 mb-12">
            <h2 className="text-3xl font-bold text-center mb-4">
              Key Features of E-Way Bill Management Software
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-10"></div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((item, i) => (
                <Card
                  key={i}
                  title={item.title}
                  description={item.desc}
                  icon={item.icon}
                  badge={undefined}
                />
              ))}
            </div>
          </section>
        </AnimatedSection>

        {/* Integration */}
        <AnimatedSection animation="fadeUp" delay={0.6}>
          <section className="py-12 md:py-16">
            <h2 className="text-3xl font-bold text-center mb-4">
              Integration with WOM Solutions Ecosystem
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-10"></div>

            <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {integrations.map((item, i) => (
                <li
                  key={i}
                  className="bg-white p-4 rounded-xl shadow flex items-center gap-3"
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </li>
              ))}
            </ul>
          </section>
        </AnimatedSection>

        {/* Benefits */}
        <AnimatedSection animation="slideLeft" delay={0.7}>
          <section className="py-12 md:py-16 bg-blue-50 rounded-2xl px-6 mb-12">
            <h2 className="text-3xl font-bold text-center mb-6">
              Benefits of Using WOM Solutions E-Way Bill Software
            </h2>

            <ul className="max-w-3xl mx-auto space-y-3 text-lg text-gray-700">
              <li>✔ Ensures regulatory compliance</li>
              <li>✔ Reduces manual data entry and errors</li>
              <li>✔ Improves shipment visibility</li>
              <li>✔ Centralized control of all E-Way Bills</li>
              <li>✔ Saves time with automation</li>
            </ul>
          </section>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection animation="slideRight" delay={0.8}>
          <section className="py-12 md:py-16">
            <h2 className="text-3xl font-bold text-center mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow">
              <Faqs faqs={faqData} />
            </div>
          </section>
        </AnimatedSection>

      </div>
    </>
  );
}

const features = [
  { title: "Fetch E-Way Bills", desc: "Automatically fetch E-Way Bills from the government portal.", icon: FaSyncAlt  },
  { title: "Create & View Bills", desc: "Generate and manage E-Way Bills from a single dashboard.", icon: FaFileInvoice },
  { title: "Advanced Search & Filter", desc: "Search bills by date, status, vehicle, or document number.", icon: FaSearch  },
  { title: "Update Vehicle Details", desc: "Add or change vehicle details without delays.", icon: FaTruck },
  { title: "Extend Validity", desc: "Extend E-Way Bill validity during transit delays.", icon: FaClock  },
  { title: "Detailed Reports", desc: "Generate reports for audits and compliance.", icon: FaChartBar  },
];

const integrations = [
  { label: "Fleet Management Software", icon: <FaTruck /> },
  { label: "Inventory Management Software", icon: <FaBox /> },
  { label: "Warehouse Management System", icon: <FaIndustry /> },
  { label: "Billing & Finance Automation", icon: <FaGlobe /> }
];
