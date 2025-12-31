import React from 'react'
import { Helmet } from 'react-helmet-async'
import '../style/About.css'
import Banner from '../components/Banner'
import WhatisBanner from '../components/WhatisBanner'
import Map from '../components/Map'
import { FaBullseye, FaEye, FaHandshake, FaUsers, FaRocket, FaShieldAlt, FaChartLine, FaCogs } from 'react-icons/fa'
import { AnimatedSection } from '../components/AnimatedSection'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | WOM Solutions</title>
        <meta
          name="description"
          content="WOM Solutions is a technology-driven company simplifying logistics, transportation, warehouse, and inventory operations through smart, scalable software solutions."
        />
      </Helmet>

      {/* Banner with animation */}
      <AnimatedSection animation="fadeUp" delay={0.3} duration={0.8}>
        <Banner
          title="Our Commitment to Excellence"
          description={
            <>
              <strong>WOM Solutions</strong> is a technology-driven company dedicated
              to simplifying logistics, transportation, warehouse, and inventory
              operations for businesses. We build smart, reliable, and easy-to-use
              software solutions that help organizations improve efficiency, reduce
              costs, and gain better control over their daily operations.
            </>
          }
          image={"https://www.womsolutions.in/static/media/driver.a2f08024.png"}
          buttons={[
            { label: "Get In Touch", link: "/contact", type: "btn-primary" },
            { label: "Our Services", link: "/services", type: "btn-outline" },
          ]}
        />
      </AnimatedSection>

      {/* Main Content Container */}
      <div className='px-4 md:px-6 lg:px-8 max-w-7xl mx-auto'>
        
        {/* Who We Are Section */}
        <AnimatedSection animation="fadeUp" delay={0.4} duration={0.9}>
          <WhatisBanner
            title="Who We Are"
            description={
              <div className="text-lg text-gray-700">
                With a strong focus on practical business needs, WOM Solutions delivers
                software that is simple to use, quick to implement, and scalable as
                businesses grow. Our solutions are designed to replace manual processes
                with automation, accuracy, and real-time visibility.
              </div>
            }
          />
        </AnimatedSection>

        {/* Core Values Section */}
        <AnimatedSection animation="slideLeft" delay={0.5} duration={0.9}>
          <section className="py-12 md:py-16">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                The principles that guide everything we do at WOM Solutions
              </p>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  icon: <FaHandshake className="text-3xl" />,
                  title: "Client Partnership",
                  description: "We believe in building lasting relationships based on trust and mutual success."
                },
                {
                  icon: <FaRocket className="text-3xl" />,
                  title: "Innovation",
                  description: "Continuously evolving our solutions to meet changing business needs."
                },
                {
                  icon: <FaShieldAlt className="text-3xl" />,
                  title: "Reliability",
                  description: "Delivering stable, secure, and dependable software solutions."
                },
                {
                  icon: <FaUsers className="text-3xl" />,
                  title: "Team Excellence",
                  description: "Investing in our team to deliver exceptional service and support."
                }
              ].map((value, index) => (
                <div 
                  key={index} 
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                >
                  <div className="text-blue-600 mb-4 text-center">
                    <div className="inline-block p-4 bg-blue-50 rounded-full">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">
                    {value.title}
                  </h3>
                  <p className="text-gray-700 text-center">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>

        {/* Mission Section */}
        <AnimatedSection animation="slideRight" delay={0.6} duration={0.9}>
          <WhatisBanner
            title="Our Mission"
            description={
              <div className="text-lg text-gray-700">
                Our mission at WOM Solutions is to help businesses operate smarter by
                providing technology that improves efficiency, transparency, and
                control. We aim to reduce operational complexity and enable companies
                to focus on growth rather than day-to-day challenges.
              </div>
            }
          />
        </AnimatedSection>

        {/* Vision Section */}
        <AnimatedSection animation="slideLeft" delay={0.7} duration={0.9}>
          <WhatisBanner
            title="Our Vision"
            description={
              <div className="text-lg text-gray-700">
                Our vision is to become a trusted technology partner for businesses by
                delivering innovative, reliable, and user-friendly logistics and
                supply chain software solutions that create long-term value.
              </div>
            }
          />
        </AnimatedSection>

        {/* Our Impact Section */}
        <AnimatedSection animation="fadeUp" delay={0.8} duration={0.9}>
          <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-gray-100 rounded-2xl px-6 md:px-8 mb-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Impact
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Helping businesses transform their operations with technology
              </p>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="text-blue-600 text-4xl mb-4">
                  <FaChartLine />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Operational Excellence</h3>
                <p className="text-gray-700">
                  Helping businesses achieve up to 40% improvement in operational efficiency through automation and real-time visibility.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="text-blue-600 text-4xl mb-4">
                  <FaCogs />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Technology Innovation</h3>
                <p className="text-gray-700">
                  Delivering cutting-edge solutions that simplify complex logistics and supply chain challenges.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="text-blue-600 text-4xl mb-4">
                  <FaUsers />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Customer Success</h3>
                <p className="text-gray-700">
                  Supporting hundreds of businesses in optimizing their operations and achieving their growth objectives.
                </p>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Map Section */}
        <AnimatedSection animation="slideRight" delay={0.9} duration={1.0}>
          <section className="py-12 md:py-16">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Presence
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Serving businesses across India with our comprehensive software solutions
              </p>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 mt-4"></div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <Map />
              <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Headquartered in Delhi</h3>
                    <p className="text-blue-100">Serving clients across India with our innovative solutions</p>
                  </div>
                  <a 
                    href="/contact" 
                    className="mt-4 md:mt-0 bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-block"
                  >
                    Visit Our Office
                  </a>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* CTA Section */}
        <AnimatedSection animation="scale" delay={1.0} duration={1.0}>
          <section className="py-12 md:py-16 mb-12">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Transform Your Business Operations?
              </h2>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                Join hundreds of businesses that trust WOM Solutions for their logistics, transportation, warehouse, and inventory management needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/contact" 
                  className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-block text-center"
                >
                  Schedule a Consultation
                </a>
                <a 
                  href="/services" 
                  className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-colors duration-300 inline-block text-center"
                >
                  Explore Our Services
                </a>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </div>
    </>
  )
}