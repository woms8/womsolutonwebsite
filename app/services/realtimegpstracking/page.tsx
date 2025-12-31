'use client';
import Banner from "../../components/Banner";
import WhatisBanner from "../../components/WhatisBanner";
import Card from "../../components/Card";
import { FaMapMarkerAlt, FaRoute, FaTachometerAlt, FaMapMarkedAlt, FaMobileAlt, FaBell, FaCar, FaGasPump, FaClock, FaShieldAlt, FaUsers, FaTruck, FaWarehouse, FaChartLine } from "react-icons/fa";
import { AnimatedSection } from "../../components/AnimatedSection";
import { IBanner } from "@/app/interfaces/banner";

export default function RealTimeGPSTracking() {
  const bannerData:IBanner={
    imageShow: false,
    formShow: false,
    title:'Real Time GPS Tracking System',
    description:(<>
      <p className="text-sm text-white/90">
            Knowing where your vehicles are at all times is essential for efficient fleet operations. <span className="font-bold">WOM Solutions' Real-Time GPS Tracking</span> helps businesses track their vehicles live, improve route planning, and ensure better control over fleet movement.
            <br />
            <br />
            With accurate location data and real-time updates, fleet managers can make faster decisions, reduce delays, and improve overall operational efficiency.
          </p>
    </>),
    buttons:[
{ label: "Live Demo", link: "#", },
 { label: "Get Quote", link: "#" }
    ]
  }
  return (
    <>
     
      <Banner
        {...bannerData}
      />

      <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
       
        <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <WhatisBanner
          title={"What Is Real-Time GPS Tracking?"}
          description={
            <p className="text-sm text-gray-700">
              Real-Time GPS Tracking is a technology that allows businesses to monitor the live location of vehicles using GPS-enabled devices. It provides continuous updates on vehicle movement, speed, and route history through a centralized system.
              <br />
              <br />
              This feature helps fleet managers stay informed and maintain complete visibility of their fleet at all times.
            </p>
          }
        />
        </AnimatedSection>

        {/* How It Works Section */}
         <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Real-Time GPS Tracking Works
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A seamless process that keeps you connected with your fleet 24/7
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaMapMarkerAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">1. GPS Device Installation</h3>
              <p className="text-gray-700">
                GPS devices are installed in vehicles to capture location data and transmit it via cellular networks.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaRoute className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">2. Data Transmission</h3>
              <p className="text-gray-700">
                Real-time location data is sent to our cloud servers, where it's processed and made available instantly.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaChartLine className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">3. Live Dashboard</h3>
              <p className="text-gray-700">
                Access live vehicle positions, routes, and analytics through our web or mobile dashboard.
              </p>
            </div>
          </div>
        </section>
</AnimatedSection>

 <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features of Real-Time GPS Tracking
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive features designed to give you complete control over your fleet
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card
                title="Live Vehicle Tracking"
                description="Track the exact location of each vehicle in real time on a digital map with accurate positioning."
                icon={FaMapMarkerAlt} badge={undefined}            />
            <Card
                title="Route History & Playback"
                description="View past routes and trips to analyze driving patterns, stops, and overall performance."
                icon={FaRoute} badge={undefined}            />
            <Card
                title="Speed & Movement Monitoring"
                description="Monitor vehicle speed and movement patterns to improve safety and regulatory compliance."
                icon={FaTachometerAlt} badge={undefined}            />
            <Card
                title="Geofencing Alerts"
                description="Set virtual boundaries and receive instant alerts when vehicles enter or exit defined areas."
                icon={FaMapMarkedAlt} badge={undefined}            />
            <Card
                title="Mobile & Web Access"
                description="Access live tracking information from both mobile devices and web platforms anytime, anywhere."
                icon={FaMobileAlt} badge={undefined}            />
            <Card
                title="Automated Alerts & Notifications"
                description="Receive alerts for route deviations, delays, unauthorized movement, and maintenance schedules."
                icon={FaBell} badge={undefined}            />
          </div>
        </section>
</AnimatedSection>
        {/* Key Features Section */}
        {/* Benefits Section */}
         <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Benefits of Real-Time GPS Tracking
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transform your fleet operations with measurable results
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <FaCar className="text-2xl text-blue-600" />,
                title: "Improved Fleet Visibility",
                description: "Gain complete visibility and control over your entire fleet in real-time"
              },
              {
                icon: <FaGasPump className="text-2xl text-green-600" />,
                title: "Reduced Fuel Costs",
                description: "Optimize routes to reduce fuel consumption by up to 15-20%"
              },
              {
                icon: <FaClock className="text-2xl text-purple-600" />,
                title: "Minimized Delays",
                description: "Improve delivery timelines and reduce operational delays"
              },
              {
                icon: <FaShieldAlt className="text-2xl text-orange-600" />,
                title: "Enhanced Safety",
                description: "Monitor driver behavior and ensure compliance with safety regulations"
              },
              {
                icon: <FaChartLine className="text-2xl text-cyan-600" />,
                title: "Better Decisions",
                description: "Make data-driven decisions with accurate real-time information"
              },
              {
                icon: <FaUsers className="text-2xl text-indigo-600" />,
                title: "Driver Accountability",
                description: "Improve driver performance and accountability through monitoring"
              }
            ].map((benefit, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              >
                <div className="flex items-start">
                  <div className="bg-gray-50 p-3 rounded-lg mr-4">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-700">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
        {/* Integration Section */}
            <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-gray-100 rounded-2xl px-6 md:px-8 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Integration With Fleet Management Software
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real-Time GPS Tracking works seamlessly with WOM Solutions' Fleet Management Software
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Trip Planning & Management",
                description: "Optimize routes and manage trips efficiently"
              },
              {
                title: "Driver Management",
                description: "Monitor driver performance and schedules"
              },
              {
                title: "Vehicle Maintenance",
                description: "Track maintenance schedules and alerts"
              },
              {
                title: "Expense Monitoring",
                description: "Monitor fuel and operational expenses"
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md text-center"
              >
                <div className="inline-block p-3 bg-blue-100 rounded-full mb-4">
                  <div className="text-blue-600 font-bold text-lg">{index + 1}</div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-700 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
         <AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        {/* Who Can Use Section */}
        <section className="py-12 md:py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who Can Use Real-Time GPS Tracking?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ideal for businesses across various industries
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <FaTruck className="text-2xl" />,
                title: "Logistics & Transport",
                description: "Companies managing transportation and logistics operations"
              },
              {
                icon: <FaCar className="text-2xl" />,
                title: "Trucking Fleets",
                description: "Trucking companies with large or small vehicle fleets"
              },
              {
                icon: <FaWarehouse className="text-2xl" />,
                title: "Distribution Businesses",
                description: "Distribution and delivery businesses optimizing routes"
              },
              {
                icon: <FaUsers className="text-2xl" />,
                title: "Service Teams",
                description: "Service and field operations teams managing mobile workforce"
              }
            ].map((industry, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-blue-600 mb-4">
                  {industry.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {industry.title}
                </h3>
                <p className="text-gray-700 text-sm">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </section>
</AnimatedSection>
<AnimatedSection animation='slideLeft' delay={0.9} duration={1}>
        {/* Why Choose WOM Solutions */}
        <section className="py-12 md:py-16 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose WOM Solutions for GPS Tracking?
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="max-w-3xl mx-auto">
              <p className="text-xl mb-6 text-center">
                Established in <span className="font-bold">2013</span>, WOM Solutions provides reliable and easy-to-use fleet management solutions. Our Real-Time GPS Tracking feature is designed to deliver accurate data, smooth performance, and actionable insights to help businesses manage fleets efficiently.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mt-10">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">10+</div>
                  <div className="text-blue-200">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">500+</div>
                  <div className="text-blue-200">Businesses Trust Us</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">24/7</div>
                  <div className="text-blue-200">Support Available</div>
                </div>
              </div>
              
              <div className="mt-10 text-center">
                <a 
                  href="/contact" 
                  className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
                >
                  Get Your Custom Solution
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