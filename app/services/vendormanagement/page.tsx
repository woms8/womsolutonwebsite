'use client';
import Banner from '../../components/Banner'
import Card from '../../components/Card';
import WhatisBanner from '../../components/WhatisBanner';
import { FaUsers, FaClipboardCheck, FaChartLine, FaFileContract, FaBell, FaDatabase, FaHandshake, FaMoneyBillWave, FaShieldAlt, FaExpandArrowsAlt } from 'react-icons/fa';
import { AnimatedSection } from '../../components/AnimatedSection';
import { IBanner } from '@/app/interfaces/banner';

export default function VendorManagement() {


  const bannerDat:IBanner={
    imageShow: false,
    formShow: false,
    title:'Vendor Management System Software',
    description: (
      <>
      <p className="text-sm">
        Managing vendors manually can be time-consuming and difficult to track. WOM Solutions' Vendor Management System Software helps businesses manage vendors, suppliers, and related processes from one centralized platform. It simplifies vendor onboarding, performance tracking, communication, and compliance, ensuring smooth and transparent operations
      </p>
      <p className="text-sm">
        This software is designed to improve efficiency, reduce risks, and build strong, long-term vendor relationships.
      </p>
      </>
    ),
    buttons:[
      {
        label:'Get In Touch',
        link:''
      },
      {
        label:'Request Demo',
        link:''
      }
    ]
  }


  return (
    <>
      {/* <Helmet>
        <title>Vendor Management System | Vendor Management Software</title>
        <meta name="description" content="Vendor Management System to streamline supplier onboarding, performance ratings, and contract management." />
      </Helmet> */}

      {/* Banner - Untouched */}
      <Banner
        {...bannerDat}    />

      {/* Main Content Container */}
      <div className='px-4 md:px-6 lg:px-8 max-w-7xl mx-auto'>
        

<AnimatedSection animation='slideLeft' delay={0.9} duration={1}>



        {/* What is VMS */}
        <WhatisBanner 
          title="What is Vendor Management System Software?"
          description={
            <p className='text-lg text-gray-700'>
              A <span className="font-bold text-blue-700">Vendor Management System (VMS)</span> is a digital solution that helps businesses manage all vendor-related activities in one place. It covers vendor registration, document management, contract tracking, performance monitoring, and communication. <br /><br />
              With WOM Solutions, businesses gain better visibility and control over their vendor ecosystem.
            </p>
          } 
        />
</AnimatedSection>
        {/* How it Works */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Vendor Management System Software Works
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-4">
                The system allows businesses to onboard vendors digitally, store vendor details and documents securely, track vendor performance, and manage approvals efficiently.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                All vendor information is updated in real time, reducing dependency on emails, spreadsheets, and manual follow-ups.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Seamless Integration</h3>
              <p className="text-gray-700">
                The software integrates seamlessly with <span className="font-semibold">Procurement Management Software</span>, ensuring smooth coordination between purchasing and vendor activities.
              </p>
            </div>
          </div>
        </section>
</AnimatedSection>
        {/* Key Features */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features of Our Vendor Management System
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive features designed to streamline your vendor management process
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {vendorFeatures.map((item, index) => (
              <Card
                key={index}
                title={item.h}
                description={item.p}
                icon={getFeatureIcon(index)} badge={undefined}              />
            ))}
          </div>
        </section>
</AnimatedSection>
 <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        {/* Benefits Section */}
        <section className="py-12 md:py-16 bg-gray-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Benefits of Vendor Management System Software
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transform your vendor relationships and drive business growth
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {procFeatures.map((item, index) => (
              <Card
                key={index}
                title={item.h}
                description={item.p}
                icon={getBenefitIcon(index)} badge={undefined}              />
            ))}
          </div>
        </section>
</AnimatedSection>
        {/* Who Can Use */}
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who Can Use a Vendor Management System?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our Vendor Management System Software is ideal for organizations across various industries
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-lg text-gray-700 mb-8 text-center">
              Whether you manage a small vendor network or a large, multi-location vendor ecosystem, our solution adapts to your business needs.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Manufacturing & Supply Chain",
                "IT & Software Services", 
                "Healthcare & Pharmaceuticals",
                "Retail & Distribution",
                "Construction & Infrastructure",
                "Corporate & Professional Services"
              ].map((industry, index) => (
                <div key={index} className="bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-colors duration-300">
                  <div className="flex items-center">
                    <div className="bg-blue-600 text-white rounded-full p-2 mr-4">
                      <FaUsers className="text-sm" />
                    </div>
                    <p className="font-semibold text-gray-800">{industry}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
</AnimatedSection>
        {/* Why Choose WOM Solutions */}
              <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-gray-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose WOM Solutions?
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-gray-700 mb-4">
                At <span className="font-bold text-blue-700">WOM Solutions</span>, we focus on building <span className="font-semibold">customizable, user-friendly, and reliable</span> software solutions that align with your business goals.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our Vendor Management System is designed to improve efficiency, ensure compliance, and give you complete control over your vendor operations.
              </p>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Why businesses trust us:</h3>
                <ul className="space-y-3">
                  {[
                    "Easy-to-use interface",
                    "Custom workflows tailored to your processes",
                    "Secure, cloud-based architecture", 
                    "Scalable solution for growing businesses",
                    "Ongoing support and system enhancements"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Take Control of Your Vendor Management</h3>
              <p className="text-lg text-gray-700 mb-4">
                Transform how you manage vendors with <span className="font-bold text-blue-700">WOM Solutions' Vendor Management System Software</span>.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Improve efficiency, reduce risks, and gain complete visibility into your vendor ecosystem, all from one powerful platform.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                <p className="font-semibold text-blue-700 text-center">
                  Contact us today to learn more or request a personalized demo.
                </p>
              </div>
              <div className="mt-6 text-center">
                <a 
                  href="/contact" 
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md"
                >
                  Request Your Demo
                </a>
              </div>
            </div>
          </div>
        </section>
        </AnimatedSection>
      </div>
    </>
  )
}

// Helper function to get icons for features
function getFeatureIcon(index: number) {
  const icons = [
    FaUsers,           // Vendor Onboarding
    FaClipboardCheck,  // Profile Management  
    FaChartLine,       // Performance Tracking
    FaFileContract,    // Approval Workflows
    FaDatabase,        // Document Management
    FaBell             // Communication
  ];
  return icons[index] || FaUsers;
}

// Helper function to get icons for benefits
function getBenefitIcon(index: number) {
  const icons = [
    FaChartLine,       // Operational Efficiency
    FaHandshake,       // Vendor Relationships
    FaMoneyBillWave,   // Cost Control
    FaShieldAlt,       // Reduced Risk
    FaExpandArrowsAlt  // Scalable
  ];
  return icons[index] || FaChartLine;
}

export const procFeatures = [
  {
    h: "Improved Operational Efficiency",
    p: "Automated workflows reduce manual effort, eliminate errors, and accelerate vendor-related processes across departments.",
  },
  {
    h: "Better Vendor Relationships",
    p: "Clear communication, structured performance evaluations, and timely payments help build trust and long-term partnerships with vendors.",
  },
  {
    h: "Cost Control & Transparency",
    p: "Gain visibility into vendor spend, identify cost-saving opportunities, and avoid unnecessary expenses through better monitoring and analysis.",
  },
  {
    h: "Reduced Risk & Improved Compliance",
    p: "Centralized compliance tracking ensures vendors meet regulatory and contractual obligations, reducing legal and operational risks.",
  },
  {
    h: "Scalable & Future-Ready",
    p: "As your business grows, the system easily scales to manage increasing vendor volumes without adding complexity.",
  },
];

export const vendorFeatures = [
  {
    h: "Vendor Onboarding & Registration",
    p: "Easily register vendors and collect required details and documents digitally.",
  },
  {
    h: "Vendor Profile Management",
    p: "Maintain complete vendor profiles, including contact details, certifications, and history.",
  },
  {
    h: "Performance Tracking",
    p: "Monitor vendor performance based on delivery, quality, and compliance.",
  },
  {
    h: "Approval Workflows",
    p: "Automate vendor approvals, updates, and status changes with clear workflows.",
  },
  {
    h: "Document & Contract Management",
    p: "Store agreements, certifications, and compliance documents securely.",
  },
  {
    h: "Communication & Notifications",
    p: "Send automated alerts and notifications for approvals, renewals, and updates.",
  },
];

// Import the check circle icon if not already imported
const FaCheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 512 512" width="16" height="16">
    <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"/>
  </svg>
);