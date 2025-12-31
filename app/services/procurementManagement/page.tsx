
'use client';

import procImage from "@/app/images/proc.png"
import Banner from "../../components/Banner";
import Card from "../../components/Card";
import WhatisBanner from "../../components/WhatisBanner";
import Faqs from "../../components/Faqs";
import { FaFileAlt, FaProductHunt, FaRegFilePowerpoint, FaShoppingCart, FaTasks } from "react-icons/fa";
import { FaDollarSign, FaFileInvoice, FaPerson } from "react-icons/fa6";
import { AnimatedSection } from "../../components/AnimatedSection";
import { IBanner } from "@/app/interfaces/banner";

const faqData = [
  {
    question: "What is Procurement Management Software?",
    answer: "It helps businesses manage purchasing activities such as requests, approvals, purchase orders, vendors, and invoices from one system."
  },
  {
    question: "How does WOM Solutions' Procurement Management Software work?",
    answer: "It reduces manual work, improves cost control, and provides complete visibility into procurement operations."
  },
  {
    question: "Can the software manage vendors?",
    answer: "Yes, it allows vendor management, performance tracking, and better supplier relationships."
  },
  {
    question: "Does it support approval workflows?",
    answer: "Yes, customizable approval workflows ensure purchases stay within budget."
  },
  {
    question: "Is it suitable for growing businesses?",
    answer: "Absolutely. The software is scalable for small, medium, and large enterprises."
  }
];

export default function ProcurementManagement() {

  const bannerData :IBanner={
    imageShow: true,
    formShow: false,
    title:'Best Procurement Management Software Solution',
    description:(<>
    <p className="text-sm">
            Managing procurement manually can lead to delays, higher costs, and a
          lack of transparency. WOM Solutions' Procurement Management Software
          streamlines the entire procurement process—from purchase requests to
          vendor selection and order tracking. <br />
            Our software improves efficiency, reduces manual effort, and gives
          businesses better control over procurement operations while ensuring
          cost savings and process transparency.
        </p>
    </>),
    image:procImage,
    buttons:[
      { label: "Get In Touch", link: "/contact", },
      { label: "Request Demo", link: "/request-demo", },
    ]
  }

  return (
    <>
    
      {/* Banner - UNTOUCHED as requested */}
      <Banner
       {...bannerData}
      />

      {/* Main Content Container with improved spacing */}
      <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* What is Procurement Section */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <WhatisBanner 
          title="What is Procurement Management Software?"
          description={<p>Procurement Management Software is a digital solution that helps
          businesses plan, manage, and track purchasing activities. It covers
          purchase requests, approvals, purchase orders, vendor management, and
          invoice tracking. <br /><br />
          With WOM Solutions, you get real-time visibility into procurement
          activities, helping you avoid delays, errors, and unnecessary costs.
          </p>} 
        />
</AnimatedSection>
        {/* How it Works Section */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How WOM Solutions Procurement Management Software Works
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-4">
                Users can create purchase requests, send vendor inquiries, receive and
                compare quotations, and convert approved requests into purchase orders.
                All data is stored securely in one place.
              </p>
              <p className="text-lg text-gray-700">
                The system integrates seamlessly with Inventory Management Software
                and Warehouse Management System Software for accurate stock planning
                and timely procurement decisions.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-gray-50 p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Benefits</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">Streamlined approval workflows</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">Centralized vendor management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">Real-time procurement tracking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">Automated purchase order generation</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
</AnimatedSection>
        {/* Features Section */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gray-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features of Our Procurement Management Software
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive features designed to optimize your procurement process
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card 
                title="Purchase Request & Approval"
                description="Create and approve purchase requests quickly with clear workflows and automated notifications."
                icon={FaTasks} badge={undefined}            />
            <Card 
                title="Purchase Order Management"
                description="Generate, track, and manage purchase orders efficiently for timely procurement."
                icon={FaProductHunt} badge={undefined}            />
            <Card 
                title="Vendor Management"
                description="Maintain comprehensive vendor details, track performance, and build better supplier relationships."
                icon={FaPerson} badge={undefined}            />
            <Card 
                title="Expense & Budget Control"
                description="Monitor procurement spending, set budget limits, and prevent overspending with real-time alerts."
                icon={FaDollarSign} badge={undefined}            />
            <Card 
                title="Invoice Tracking"
                description="Track invoices and payments systematically for accurate financial records and reconciliation."
                icon={FaFileInvoice} badge={undefined}            />
            <Card 
                title="Reports & Insights"
                description="Analyze procurement performance with detailed reports, analytics, and actionable insights."
                icon={FaRegFilePowerpoint} badge={undefined}            />
          </div>
        </section>
</AnimatedSection>
        {/* Integrations Section */}
          <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Seamless Integration With Other WOM Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our Procurement Management Software integrates perfectly with other WOM Solutions to create a unified business ecosystem
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="text-blue-600 text-2xl mb-4">
                <FaShoppingCart />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Inventory Management Software
              </h3>
              <p className="text-gray-700">
                Accurate stock planning and avoidance of over-purchasing through real-time inventory visibility.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="text-blue-600 text-2xl mb-4">
                <FaFileAlt />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Warehouse Management System
              </h3>
              <p className="text-gray-700">
                Smooth inwarding, storage, and inventory tracking for optimized warehouse operations.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="text-blue-600 text-2xl mb-4">
                <FaDollarSign />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Project Cost Estimation Software
              </h3>
              <p className="text-gray-700">
                Estimate project costs using vendor quotations and procurement data for accurate budgeting.
              </p>
            </div>
          </div>
        </section>
</AnimatedSection>
        {/* FAQ Section */}
             <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Get answers to common questions about our Procurement Management Software
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <Faqs faqs={faqData} />
            
            <div className="mt-10 text-center">
              <p className="text-gray-600 mb-4">
                Still have questions? We're here to help!
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300"
              >
                Contact Our Experts
              </a>
            </div>
          </div>
        </section>
        </AnimatedSection>
      </div>
    </>
  );
}