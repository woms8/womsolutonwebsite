'use client';
import Banner from "../../components/Banner";
import Faqs from "../../components/Faqs";
import Card from "../../components/Card";
import WhatisBanner from "../../components/WhatisBanner";
import { FaSearch, FaExchangeAlt, FaBell, FaChartBar, FaWarehouse, FaSyncAlt, FaShieldAlt, FaClock, FaMoneyBillWave, FaLightbulb, FaLocationArrow } from "react-icons/fa";
import { AnimatedSection } from "../../components/AnimatedSection";
import { IBanner } from "@/app/interfaces/banner";

import inventory from '@/app/images/inventory.jpg'


export default function InventoryManagement() {
  const bannerData : IBanner={
    title:'',
    description:'',
    imageShow:true,
    formShow:false,
    image:inventory,
   buttons:[
    { label: "Live Demo", link: "#" }
   ]
  }
  return (
    <>
      {/* <Helmet>
        <title>
          Inventory Management Software | Smart Stock Control – WOM Solutions
        </title>
        <meta
          name="description"
          content="WOM Solutions offers easy-to-use Inventory Management Software to track stock in real time, reduce errors, and improve inventory control."
        />
      </Helmet> */}

      {/* Banner - Untouched */}
      <Banner
       {...bannerData}
      />


      

      {/* Main Content Container */}
      <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
       <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <WhatisBanner
        title="How WOM Solutions Inventory Management Software Helps Your Business"
        description={
          <p className="text-sm"> 
          Our Inventory Management Software is built to reduce complexity and improve efficiency. It helps you avoid common inventory problems like overstocking, stock shortages, and misplaced items. <br /><br />
            The system provides real-time updates, automated reports, and clear dashboards, allowing you to manage inventory smoothly and confidently. </p>
        }
      />
      </AnimatedSection>
        {/* Features Section */}
           <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features of Inventory Management Software
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive features designed to optimize your inventory control and stock management
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {keyFeatures.map((feature, index) => (
              <div key={index} className="transform hover:-translate-y-1 transition-transform duration-300">
                <Card
                  title={feature.title}
                  description={feature.description}
                  icon={getFeatureIcon(index)} badge={undefined}                />
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
        {/* Benefits Section */}
           <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Benefits of Using Inventory Management Software
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transform your inventory operations and drive business efficiency
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: FaShieldAlt, text: "Reduce inventory losses and errors" },
              { icon: FaClock, text: "Improve order accuracy and fulfillment" },
              { icon: FaMoneyBillWave, text: "Save time by automating tasks" },
              { icon: FaChartBar, text: "Control inventory costs" },
              { icon: FaLightbulb, text: "Make better decisions with real-time data" },
              { icon: FaLocationArrow, text: "Optimize warehouse space utilization" }
            ].map((benefit, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start">
                  <div className="bg-green-100 text-green-600 rounded-lg p-3 mr-4">
                    <benefit.icon className="text-xl" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{benefit.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              How It Transforms Your Business
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-blue-600 text-3xl mb-3">📈</div>
                <h4 className="font-semibold text-gray-800 mb-2">Increased Accuracy</h4>
                <p className="text-gray-700">Reduce stock discrepancies by up to 99%</p>
              </div>
              <div className="p-4">
                <div className="text-blue-600 text-3xl mb-3">⏱️</div>
                <h4 className="font-semibold text-gray-800 mb-2">Time Savings</h4>
                <p className="text-gray-700">Save 15+ hours weekly on manual tracking</p>
              </div>
              <div className="p-4">
                <div className="text-blue-600 text-3xl mb-3">💰</div>
                <h4 className="font-semibold text-gray-800 mb-2">Cost Reduction</h4>
                <p className="text-gray-700">Lower carrying costs by 20-30%</p>
              </div>
            </div>
          </div>
        </section>
</AnimatedSection>
        {/* Integration Section */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Seamless System Integration
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-gray-100 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Works Perfectly With Other WOM Solutions
              </h3>
              <p className="text-lg text-gray-700">
                Our Inventory Management Software integrates seamlessly with other business systems for complete operational visibility
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="text-blue-600 text-3xl mb-4">🏗️</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Warehouse Management</h4>
                <p className="text-gray-700">Optimize storage and picking operations</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="text-blue-600 text-3xl mb-4">🚚</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Transport Management</h4>
                <p className="text-gray-700">Sync inventory with delivery operations</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="text-blue-600 text-3xl mb-4">🛒</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Procurement System</h4>
                <p className="text-gray-700">Automate purchase orders based on stock levels</p>
              </div>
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
              Get answers to common questions about our Inventory Management Software
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <Faqs faqs={[
              {
                question: "What is Inventory Management Software?",
                answer: "Inventory Management Software is a digital solution that helps businesses track, manage, and control their stock levels in real-time. It provides complete visibility into inventory across multiple locations, automates stock tracking, and generates insightful reports for better decision-making."
              },
              {
                question: "What are the benefits of inventory management?",
                answer: "Benefits include reduced errors, improved order accuracy, time savings, cost control, and better decision-making. Businesses typically see 99% inventory accuracy, 20-30% reduction in carrying costs, and 15+ hours saved weekly on manual tracking."
              },
              {
                question: "Can it manage inventory at multiple locations?",
                answer: "Yes, the software supports multi-location inventory management for businesses with several warehouses, stores, or distribution centers. You can track and manage inventory across all locations from a single dashboard."
              },
              {
                question: "Is it easy for non-technical staff?",
                answer: "Absolutely, the software is designed with a user-friendly interface that is easy to navigate for all users. We provide comprehensive training and support to ensure your team can use the system effectively from day one."
              },
              {
                question: "How long does implementation take?",
                answer: "Implementation typically takes 2-4 weeks depending on your business size and requirements. We follow a structured onboarding process with dedicated support to ensure smooth deployment."
              }
            ]} />
            
            <div className="mt-10 text-center">
              <div className="bg-blue-50 p-6 rounded-xl mb-6">
                <p className="text-lg text-gray-700 mb-4">
                  Ready to transform your inventory management?
                </p>
                <a 
                  href="/contact" 
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md"
                >
                  Schedule Your Demo Today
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
    FaSearch,           // Real-Time Tracking
    FaExchangeAlt,      // Stock In/Out Management
    FaBell,             // Low Stock Alerts
    FaChartBar,         // Reports & Analytics
    FaWarehouse,        // Multi-Location Management
    FaSyncAlt           // Easy Integration
  ];
  return icons[index] || FaSearch;
}

const keyFeatures = [
  {
    title: "Real-Time Inventory Tracking",
    description: "Track inventory in real-time with live updates, instant alerts, and comprehensive visibility across all stock levels."
  }, 
  {
    title: "Stock In & Stock Out Management",
    description: "Easily manage incoming and outgoing inventory with automated processes, reducing manual errors by up to 99%."
  }, 
  {
    title: "Low Stock Alerts",
    description: "Receive automatic alerts when inventory reaches minimum levels to prevent stockouts and maintain optimal stock levels."
  }, 
  {
    title: "Inventory Reports & Analytics",
    description: "Access clear, customizable reports to analyze stock movement, turnover rates, and inventory performance metrics."
  }, 
  {
    title: "Multi-Location Inventory Management",
    description: "Manage inventory across multiple warehouses, stores, or distribution centers from a single, unified system."
  }, 
  {
    title: "Easy Integration",
    description: "Seamlessly integrates with warehouse management, transport management, and procurement systems for complete operational visibility."
  }
];