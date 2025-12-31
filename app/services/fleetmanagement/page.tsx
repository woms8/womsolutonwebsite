'use client';
import Banner from "../../components/Banner";
import Card from "../../components/Card";
import Faqs from "../../components/Faqs";
import { FaMapMarkerAlt, FaRoute, FaUserTie, FaGasPump, FaWrench, FaChartBar, FaShieldAlt, FaMoneyBillWave, FaClock, FaCheckCircle } from "react-icons/fa";
import { AnimatedSection } from "../../components/AnimatedSection";
import { IBanner } from "@/app/interfaces/banner";

export default function FleetManagement() {
  const bannerData : IBanner={
    imageShow: false,
    formShow: false,
    title:'Fleet Management System',
    description:(<>
    <p className="text-sm">
            WOM Solutions' Fleet Management System is designed to help you operate your fleet without constant phone calls. The software enables smart trip planning, expense management at trip, driver, vehicle, and fleet levels, and reduces communication gaps. With better visibility and control, you can manage daily operations efficiently and focus more on growing your business.
          </p>
    </>),
    buttons:[{ label: "Start Free Trial", link: "#"}]

  }
  return (
    <>
      {/* <Helmet>
      

      {/* Banner - Untouched */}
      <Banner
      {...bannerData}
      />

      {/* Main Content Container */}
      <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        {/* Features Section */}
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What are the Features of Fleet Management Software?
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>

          <div className="max-w-4xl mx-auto mb-10">
            <p className="text-lg text-gray-700 text-center">
              Our Fleet Management Software helps your business manage vehicles in a smarter and more organized way. It provides complete visibility into fleet activities through real-time vehicle tracking, reduces manual work, and improves overall efficiency.
            </p>
            <p className="text-lg text-gray-700 text-center mt-4">
              The system is easy to use and offers useful information to help you make better decisions every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Real-Time Vehicle Tracking",
                description: "Track vehicles live and know their exact location at any time with GPS accuracy.",
                icon: FaMapMarkerAlt
              },
              {
                title: "Route Optimization",
                description: "Choose the best routes to save fuel, time, and delivery costs with intelligent routing algorithms.",
                icon: FaRoute
              },
              {
                title: "Driver Management",
                description: "Monitor driver performance, behavior, and compliance to improve safety and efficiency.",
                icon: FaUserTie
              },
              {
                title: "Fuel & Expense Monitoring",
                description: "Control fuel usage, track operational expenses, and identify cost-saving opportunities.",
                icon: FaGasPump
              },
              {
                title: "Maintenance Alerts",
                description: "Receive timely reminders for scheduled maintenance to avoid vehicle breakdowns and extend vehicle life.",
                icon: FaWrench
              },
              {
                title: "Reports & Analytics",
                description: "Access clear, customizable reports for data-driven decisions and performance analysis.",
                icon: FaChartBar
              }
            ].map((item, index) => (
              <Card 
                key={index}
                title={item.title}
                description={item.description}
                icon={item.icon} badge={undefined}              />
            ))}
          </div>
        </section>
</AnimatedSection>
     <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        {/* Benefits Section */}
        <section className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Benefits of Our Fleet Management System
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transform your fleet operations with measurable improvements
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <FaMoneyBillWave className="text-2xl text-green-600" />,
                title: "Cost Reduction",
                value: "15-25%",
                description: "Lower fuel and maintenance costs"
              },
              {
                icon: <FaClock className="text-2xl text-blue-600" />,
                title: "Time Savings",
                value: "10-20 hrs",
                description: "Weekly administrative time saved"
              },
              {
                icon: <FaShieldAlt className="text-2xl text-purple-600" />,
                title: "Safety Improvement",
                value: "40-60%",
                description: "Reduced accidents and incidents"
              },
              {
                icon: <FaChartBar className="text-2xl text-orange-600" />,
                title: "Efficiency Boost",
                value: "25-35%",
                description: "Improved fleet utilization"
              }
            ].map((benefit, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md text-center"
              >
                <div className="inline-block p-3 rounded-full bg-gray-50 mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{benefit.value}</h3>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{benefit.title}</h4>
                <p className="text-gray-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
        {/* Industries Section */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who Uses Our Fleet Management Software?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ideal for businesses across multiple industries
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Logistics & Transportation",
              "E-commerce & Retail Delivery",
              "Construction & Infrastructure",
              "Manufacturing & Distribution",
              "Field Service & Maintenance",
              "Corporate & Government Fleets"
            ].map((industry, index) => (
              <div 
                key={index} 
                className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center">
                  <FaCheckCircle className="text-green-500 mr-3" />
                  <span className="font-medium text-gray-800">{industry}</span>
                </div>
              </div>
            ))}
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
              Get answers to common questions about Fleet Management System (FMS) Software
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <Faqs faqs={fleetFaqs} />
            </div>

            <div className="mt-10 bg-gradient-to-r from-blue-50 to-gray-100 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Optimize Your Fleet Operations?
              </h3>
              <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
                Start your free trial today and experience the difference our Fleet Management System can make for your business.
              </p>
              <a 
                href="#" 
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md"
              >
                Start Your Free Trial Now
              </a>
              <p className="text-gray-600 mt-4 text-sm">
                No credit card required • 14-day free trial • Full support included
              </p>
            </div>
          </div>
        </section>
        </AnimatedSection>
      </div>
    </>
  );
}

export const fleetFaqs = [
  {
    question: "What is a fleet management software?",
    answer: "Fleet management software helps businesses manage vehicles, drivers, and trips efficiently through real-time tracking, route optimization, maintenance alerts, and analytics. It provides a centralized platform to monitor all fleet activities, reduce operational costs, and improve overall efficiency.",
  },
  {
    question: "What are the key benefits of implementing a fleet management system?",
    answer: (
      <div>
        <p className="mb-3">Implementing a fleet management system provides numerous benefits including:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li className="text-gray-700"><span className="font-semibold">Real-time vehicle tracking</span> - Monitor fleet location and status 24/7</li>
          <li className="text-gray-700"><span className="font-semibold">Reduced operational costs</span> - Lower fuel consumption and maintenance expenses</li>
          <li className="text-gray-700"><span className="font-semibold">Improved driver performance</span> - Monitor behavior and encourage safe driving</li>
          <li className="text-gray-700"><span className="font-semibold">Simplified maintenance</span> - Automated scheduling and alerts for vehicle servicing</li>
          <li className="text-gray-700"><span className="font-semibold">Better reporting</span> - Data-driven insights for informed decision-making</li>
          <li className="text-gray-700"><span className="font-semibold">Enhanced compliance</span> - Ensure adherence to regulations and safety standards</li>
        </ul>
      </div>
    ),
  },
  {
    question: "How does fleet management software handle compliance?",
    answer: "Our fleet management software automatically tracks licenses, insurance, maintenance schedules, and regulatory requirements. It sends automated alerts for renewals and inspections, generates compliance reports, and maintains digital records to ensure your fleet meets all legal and safety standards. The system helps you avoid penalties and maintain operational compliance effortlessly.",
  },
  {
    question: "Is the software suitable for small businesses?",
    answer: "Yes, our Fleet Management System is designed to scale with your business. Whether you have 5 vehicles or 500, our solution adapts to your needs. Small businesses benefit from reduced administrative workload, better cost control, and improved operational efficiency from day one.",
  },
  {
    question: "How long does implementation take?",
    answer: "Implementation typically takes 2-4 weeks depending on your fleet size and specific requirements. We provide complete support during setup, including hardware installation (if needed), software configuration, and team training to ensure a smooth transition.",
  },
];