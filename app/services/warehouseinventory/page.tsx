'use client';
import warehouseImage from "../../images/po.png"
import Banner from '../../components/Banner';
import WhyChoose from '../../components/WhyChoose';
import { FaWarehouse, FaEye, FaUserCheck, FaBoxOpen, FaTruckLoading, FaChartLine, FaSyncAlt, FaShieldAlt, FaClock, FaExpandArrowsAlt } from "react-icons/fa";
import WhatisBanner from '../../components/WhatisBanner';
import { AnimatedSection } from '../../components/AnimatedSection';
import { IBanner } from "@/app/interfaces/banner";
import po from '@/app/images/po.png'

export default function WarehouseInventory() {

  const bannerData:IBanner={
    title: 'Warehouse Management System Software',
    description: 'Best Warehouse Management System in Delhi, India',
    imageShow: true,
    formShow: false,
    image:po,
    buttons:[{
      label:'Live Demo',
      link:''
    }]
  }

  return (
    <>
     

      {/* Banner - Untouched */}
      <Banner
        {...bannerData}
      />

      {/* Main Content Container */}
      <div className='px-4 md:px-6 lg:px-8 max-w-7xl mx-auto'>
        
        {/* What is WMS Section */}
          <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <WhatisBanner 
          title="What is Warehouse Management System Software?"
          description={
            <p className='text-lg text-gray-700'>
              Warehouse Management System (WMS) Software is a digital solution that helps businesses manage warehouse operations efficiently. It covers inventory tracking, order fulfillment, stock management, and warehouse layout optimization.
              <br /><br />
              At WOM Solutions, our Warehouse & Inventory Management System software is designed to simplify warehouse operations, improve inventory accuracy, and provide real-time visibility. The system helps businesses store, track, and move goods efficiently while reducing manual work and operational costs.
            </p>
          } 
        />
        </AnimatedSection>

        {/* Why Choose Section */}
         <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <WhyChoose 
          title="Why Choose WOM Solutions for Warehouse Management System Software in Delhi?" 
          subtitle="Our WMS software is designed to streamline warehouse operations and enhance inventory accuracy." 
          features={whyChooseFeatures} 
        />
</AnimatedSection>
        {/* Features Section */}
         <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features of Our WMS Software
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions designed to optimize your warehouse operations and inventory management
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <FaBoxOpen className="text-3xl text-blue-600" />,
                title: "Inventory Tracking",
                description: "Real-time tracking of all inventory items with barcode/RFID support"
              },
              {
                icon: <FaTruckLoading className="text-3xl text-blue-600" />,
                title: "Order Fulfillment",
                description: "Automated picking, packing, and shipping processes"
              },
              {
                icon: <FaChartLine className="text-3xl text-blue-600" />,
                title: "Stock Optimization",
                description: "Smart algorithms to optimize stock levels and reduce carrying costs"
              },
              {
                icon: <FaSyncAlt className="text-3xl text-blue-600" />,
                title: "Seamless Integration",
                description: "Connect with ERP, TMS, and e-commerce platforms"
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              >
                <div className="text-center mb-4">
                  <div className="inline-block p-4 bg-blue-50 rounded-full">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-700 text-center">
                  {feature.description}
                </p>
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
              Business Benefits
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transform your warehouse operations with measurable results
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 text-green-600 rounded-lg p-3 mr-4">
                  <FaShieldAlt className="text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Enhanced Accuracy</h3>
              </div>
              <p className="text-gray-700">
                Achieve 99.9% inventory accuracy with real-time tracking and automated data capture.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 text-blue-600 rounded-lg p-3 mr-4">
                  <FaClock className="text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Improved Efficiency</h3>
              </div>
              <p className="text-gray-700">
                Reduce order processing time by 40-60% with optimized workflows and automation.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 text-purple-600 rounded-lg p-3 mr-4">
                  <FaExpandArrowsAlt className="text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Scalable Growth</h3>
              </div>
              <p className="text-gray-700">
                Easily scale operations to handle 2-10x more volume without proportional cost increases.
              </p>
            </div>
          </div>
        </section>
</AnimatedSection>
  <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        {/* CTA Section */}
        <section className="py-12 md:py-16 mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Optimize Your Warehouse Operations?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Join hundreds of businesses in Delhi and across India who have transformed their warehouse management with WOM Solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-block text-center"
              >
                Get Custom Quote
              </a>
              <a 
                href="#" 
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-colors duration-300 inline-block text-center"
              >
                View Case Studies
              </a>
            </div>
          </div>
        </section>
        </AnimatedSection>
      </div>
    </>
  );
}

export const whyChooseFeatures = [
  {
    icon: <FaWarehouse className="w-8 h-8 text-blue-500" />,
    title: "Advanced Warehouse Management",
    description:
      "WOM Solutions offers advanced and easy-to-use Warehouse Management System Software in Delhi that helps businesses manage their warehouse operations smoothly and efficiently. In a fast-paced city like Delhi, where storage, order volume, and delivery timelines are critical, our software provides complete control over warehouse activities from a single platform.",
  },
  {
    icon: <FaEye className="w-8 h-8 text-blue-500" />,
    title: "Real-Time Visibility",
    description:
      "One of the key reasons to choose WOM Solutions is real-time visibility. You can track inventory accurately, know where each item is stored, and avoid stock shortages or overstocking. This helps improve order accuracy and ensures timely deliveries to your customers.",
  },
  {
    icon: <FaUserCheck className="w-8 h-8 text-blue-500" />,
    title: "User-Friendly & Scalable",
    description:
      "Our system is user-friendly and easy to learn, even for teams with minimal technical experience. With seamless integration, scalable features, and reliable support, WOM Solutions helps reduce costs, improve efficiency, and manage warehouses with confidence.",
  },
];