'use client';
import Banner from "../../components/Banner";
import { FaFileInvoice, FaClock, FaChartLine, FaShieldAlt, FaSyncAlt, FaUsers, FaMoneyBillWave, FaBell, FaDatabase, FaCheckCircle } from "react-icons/fa";
import { AnimatedSection } from "../../components/AnimatedSection";
import { IBanner } from "@/app/interfaces/banner";

export default function BillingFinance() {

  const bannerData : IBanner={
    imageShow: false,
    formShow: false,
    title:'Billing & Finance Automation Software',
    description:(<>
    
    <p className="text-sm">
            In today's fast-moving business world, manual billing and financial
            processes can slow you down, cause errors, and make it hard to track
            cash flow. WOM Solutions' Billing and Finance Automation Software helps
            automate key financial tasks, improve accuracy, and give businesses
            greater control over billing and finance operations.
            <br />
            Our solution reduces manual work, improves cash flow management, and
            gives businesses complete control over their financial data.
          </p>
    </>),
    buttons:[
      { label: "Live Demo", link: "#" }
    ]

  }


  return (
    <>
     

      {/* PAGE BANNER - Untouched */}
      <Banner
     {...bannerData}
      />

      {/* Main Content Container */}
      <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        
         <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        {/* Section 1: Automate Billing Workflows */}
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Automate Your Billing Workflows with Ease
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                With our Billing and Finance Automation Software, you can automate your
                entire billing cycle—from invoice creation to payment tracking—without
                relying on spreadsheets or paperwork.
              </p>
              
              <div className="space-y-4">
                {[
                  "Generate invoices automatically based on transactions or services",
                  "Track customer payments and outstanding balances in real time",
                  "Send alerts and reminders for due or overdue payments",
                  "Customize billing workflows to match your business needs"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                    <span className="font-medium text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
              
              <p className="text-lg text-gray-700 mt-6">
                This automation reduces errors, speeds up billing, and ensures faster
                turnaround times.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="text-blue-600 text-4xl mb-4">
                <FaFileInvoice />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Automation Benefits</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="bg-green-100 text-green-600 rounded-full p-2 mr-3">
                    <FaClock className="text-sm" />
                  </div>
                  <span className="text-gray-700">70% faster invoice processing</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-blue-100 text-blue-600 rounded-full p-2 mr-3">
                    <FaChartLine className="text-sm" />
                  </div>
                  <span className="text-gray-700">99% accuracy in billing</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-purple-100 text-purple-600 rounded-full p-2 mr-3">
                    <FaMoneyBillWave className="text-sm" />
                  </div>
                  <span className="text-gray-700">30% faster payment collection</span>
                </div>
              </div>
            </div>
          </div>
        </section>
</AnimatedSection>
 <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features of Our Billing and Finance Automation Software
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive features designed to streamline your financial operations
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <FaFileInvoice className="text-2xl" />,
                title: "Automated Invoice Generation",
                description: "Create accurate, professional invoices instantly with customizable templates."
              },
              {
                icon: <FaClock className="text-2xl" />,
                title: "Real-Time Payment Tracking",
                description: "Monitor payments and balances with live dashboards and instant updates."
              },
              {
                icon: <FaChartLine className="text-2xl" />,
                title: "Expense Management",
                description: "Record, categorize, and organize expenses automatically for better control."
              },
              {
                icon: <FaBell className="text-2xl" />,
                title: "Alerts & Notifications",
                description: "Automated reminders for billing, payments, and financial deadlines."
              },
              {
                icon: <FaDatabase className="text-2xl" />,
                title: "Financial Reporting & Analytics",
                description: "Clear insights and detailed reports to support smart financial decisions."
              },
              {
                icon: <FaShieldAlt className="text-2xl" />,
                title: "Secure & Centralized Data",
                description: "All finance data stored safely in one encrypted, centralized location."
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-blue-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-700">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
        {/* Section 2: Key Features */}
        {/* Section 3: Benefits */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Benefits of Billing and Finance Automation
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                title: "Time Savings",
                description: "Eliminate repetitive manual tasks",
                color: "bg-green-100 text-green-800"
              },
              {
                title: "Error Reduction",
                description: "Minimize calculation and invoice errors",
                color: "bg-red-100 text-red-800"
              },
              {
                title: "Cash Flow",
                description: "Improve with faster billing cycles",
                color: "bg-blue-100 text-blue-800"
              },
              {
                title: "Better Reporting",
                description: "Enhance decision-making capabilities",
                color: "bg-purple-100 text-purple-800"
              },
              {
                title: "Team Efficiency",
                description: "Increase productivity across finance teams",
                color: "bg-orange-100 text-orange-800"
              }
            ].map((benefit, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-xl shadow-md"
              >
                <div className={`inline-block rounded-full p-4 mb-4 ${benefit.color}`}>
                  <div className="text-2xl font-bold">{index + 1}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-700">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
        {/* Section 4: Who Can Benefit */}
         <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-gray-100 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who Can Benefit from Billing and Finance Automation?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ideal for businesses across various industries
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Small and medium businesses",
              "Logistics and transport companies",
              "Manufacturing and trading firms",
              "Service-based businesses",
              "Finance and accounting teams",
              "Retail and e-commerce companies"
            ].map((industry, index) => (
              <div 
                key={index} 
                className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center">
                  <div className="bg-blue-100 text-blue-600 rounded-full p-2 mr-3">
                    <FaUsers className="text-sm" />
                  </div>
                  <span className="font-medium text-gray-800">{industry}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
        {/* Section 5: Why Choose WOM Solutions */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose WOM Solutions?
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                WOM Solutions has been delivering reliable software since 2013. Our
                Billing and Finance Automation Software is designed to help you reduce
                manual errors, speed up finance workflows, and focus on growing your business.
              </p>
              
              <div className="space-y-4">
                {[
                  "Easy to use and quick to implement",
                  "Secure and scalable for growing businesses",
                  "Integrated with other operational systems",
                  "Supported by reliable customer service"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-green-100 text-green-600 rounded-full p-2 mr-4">
                      <FaCheckCircle className="text-sm" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">Ready to Automate Your Finances?</h3>
              <p className="mb-6">
                Experience the power of automated billing and finance management with
                WOM Solutions. Our proven track record since 2013 ensures you get
                reliable, efficient, and secure financial automation.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <FaSyncAlt className="mr-3" />
                  <span>Seamless integration with existing systems</span>
                </div>
                <div className="flex items-center">
                  <FaShieldAlt className="mr-3" />
                  <span>Bank-level security for your financial data</span>
                </div>
                <div className="flex items-center">
                  <FaChartLine className="mr-3" />
                  <span>Real-time analytics and insights</span>
                </div>
              </div>
              <div className="mt-8 text-center">
                <a 
                  href="/contact" 
                  className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-md"
                >
                  Schedule a Live Demo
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