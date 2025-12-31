import { Helmet } from "react-helmet-async"
import Banner from "../../components/Banner"
import { AnimatedSection } from "../../components/AnimatedSection"
import { useState } from "react"
import { FaCheckCircle, FaCogs, FaChartLine, FaDatabase, FaShieldAlt, FaUsers, FaSync, FaCloud } from 'react-icons/fa'
import { GiFactory, GiTruck } from 'react-icons/gi'

const ErpSoftware = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    requirement: "",
    company: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    setTimeout(() => {
      console.log("ERP Inquiry submitted:", formData)
      setIsSubmitting(false)
      setIsSubmitted(true)
      
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({ name: "", phone: "", email: "", requirement: "", company: "" })
      }, 3000)
    }, 1500)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const features = [
    {
      icon: <FaDatabase className="text-blue-500" size={24} />,
      title: "Centralized Database",
      description: "Single source of truth for all logistics and transport operations"
    },
    {
      icon: <FaChartLine className="text-green-500" size={24} />,
      title: "Real-time Analytics",
      description: "Advanced reporting and business intelligence dashboards"
    },
    {
      icon: <FaSync className="text-purple-500" size={24} />,
      title: "Process Automation",
      description: "Automate workflows from order to delivery"
    },
    {
      icon: <FaShieldAlt className="text-red-500" size={24} />,
      title: "Compliance Management",
      description: "Stay compliant with industry regulations"
    },
    {
      icon: <FaUsers className="text-yellow-500" size={24} />,
      title: "Multi-user Access",
      description: "Role-based access control for different departments"
    },
    {
      icon: <FaCloud className="text-cyan-500" size={24} />,
      title: "Cloud-based Solution",
      description: "Access your ERP from anywhere, anytime"
    }
  ]

  const benefits = [
    "30% reduction in operational costs",
    "50% faster order processing",
    "Real-time inventory tracking",
    "Automated billing and invoicing",
    "Improved customer satisfaction",
    "Enhanced decision-making capabilities"
  ]

  const modules = [
    "Order Management",
    "Inventory Control",
    "Fleet Management",
    "Warehouse Management",
    "Accounting & Finance",
    "Human Resources",
    "Customer Relationship",
    "Reporting & Analytics"
  ]

  return (
    <>
      <Helmet>
        <title>ERP for Logistics | Integrated Transport Management System</title>
        <meta
          name="description"
          content="Comprehensive ERP software for logistics companies. Manage operations, finance, inventory, and compliance with our integrated solution."
        />
        <meta name="keywords" content="ERP software, logistics ERP, transport ERP, warehouse management, fleet management, TMS software" />
        <link rel="canonical" href="https://yourdomain.com/erp-software" />
      </Helmet>

      {/* Banner Section */}
      <Banner 
        title={"ERP for Logistics"}
        description={
          
        "    Integrated ERP solutions to manage operations, finance, inventory, and compliance.  "
       
        }
        buttons={[
          { label: "Get Free Demo", link: "#contact-form", type: "btn-primary" },
          { label: "View Features", link: "#features", type: "secondary" }
        ]}
      />

      {/* Hero Image Section */}
      <AnimatedSection delay={0.3} duration={0.8} animation="fadeUp">
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="relative rounded-2xl h-1/2 overflow-hidden shadow-2xl">
                <img 
                  src="https://www.womsolutions.in/static/media/erpsoftware.a3b4d77e.jpg" 
                  alt="ERP Software Dashboard" 
                  className="w-full h-1/2 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Unified Logistics Management Platform</h3>
                  <p className="text-white/90">One platform to manage all your logistics operations seamlessly</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ERP Services Section */}
      <AnimatedSection delay={0.4} duration={0.8} animation="slideUp">
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Comprehensive ERP Software Services
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Our organization has created a niche in offering Manufacturing, Logistics, and Transporters ERP Software Services to our clients. Our experts provide user-friendly ERP software that works exceptionally well.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    These Manufacturing ERP Software Services are highly acclaimed and have gained substantial customer support through their reliability and efficiency.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <GiFactory className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                      <span className="text-gray-800 font-medium">Manufacturing Integration</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <GiTruck className="text-green-500 mt-1 flex-shrink-0" size={20} />
                      <span className="text-gray-800 font-medium">Transport & Logistics Management</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <FaCogs className="text-purple-500 mt-1 flex-shrink-0" size={20} />
                      <span className="text-gray-800 font-medium">Customizable Modules</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Our ERP?</h3>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <FaCheckCircle className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Animated GIF Section */}
      <AnimatedSection delay={0.5} duration={0.8} animation="fadeUp">
        <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://www.womsolutions.in/static/media/70226.8660704b.gif" 
                  alt="ERP Software in Action" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Real-time Operations Dashboard</h3>
                  <p className="text-white/90">Monitor all your logistics operations in real-time</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection delay={0.6} duration={0.8} animation="slideUp" id="features">
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Features</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Everything you need to streamline your logistics operations
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Modules Section */}
      <AnimatedSection delay={0.7} duration={0.8} animation="slideUp">
        <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive ERP Modules</h2>
                <p className="text-xl text-gray-600">All essential modules for complete logistics management</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {modules.map((module, index) => (
                  <div 
                    key={index}
                    className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {module}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Contact Form Section */}
      <AnimatedSection delay={0.8} duration={0.8} animation="fadeUp" id="contact-form">
        <section className="py-16 bg-gradient-to-br from-gray-900 to-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-2">Get Your ERP Demo</h3>
                  <p className="text-white/60">Fill in your details and our team will contact you within 24 hours</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Your Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="w-full px-4 py-3 pl-12 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                        />
                        <div className="absolute left-4 top-3.5">
                          <svg className="w-5 h-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    <div className="group">
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 123-4567"
                          required
                          className="w-full px-4 py-3 pl-12 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                        />
                        <div className="absolute left-4 top-3.5">
                          <svg className="w-5 h-5 text-gray-400 group-focus-within:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:col-span-2 group">
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          required
                          className="w-full px-4 py-3 pl-12 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                        />
                        <div className="absolute left-4 top-3.5">
                          <svg className="w-5 h-5 text-gray-400 group-focus-within:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:col-span-2 group">
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company Name"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                      />
                    </div>
                    
                    <div className="md:col-span-2 group">
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Describe Your Requirements *
                      </label>
                      <textarea
                        name="requirement"
                        value={formData.requirement}
                        onChange={handleChange}
                        placeholder="Tell us about your logistics challenges and requirements..."
                        rows="4"
                        required
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 resize-none"
                      />
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                    <div className="flex items-center gap-2 text-white/70 text-sm">
                      <input
                        type="checkbox"
                        id="privacy"
                        required
                        className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-blue-500 focus:ring-blue-500/20"
                      />
                      <label htmlFor="privacy">
                        I agree to the <a href="/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</a>
                      </label>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting || isSubmitted}
                      className={`px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 transform hover:-translate-y-0.5 ${
                        isSubmitting 
                          ? 'bg-gray-600 cursor-not-allowed' 
                          : isSubmitted
                          ? 'bg-green-500 hover:bg-green-600'
                          : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg hover:shadow-xl'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span className="font-medium">Submitting...</span>
                          </>
                        ) : isSubmitted ? (
                          <>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="font-medium">Request Submitted!</span>
                          </>
                        ) : (
                          <>
                            <span className="font-medium">Enquire Now</span>
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </>
                        )}
                      </div>
                    </button>
                  </div>
                  
                  <div className="text-center pt-4 border-t border-white/10">
                    <p className="text-white/60 text-sm">
                      <span className="text-green-400">✓</span> No obligation • <span className="text-yellow-400">✓</span> Free consultation • <span className="text-blue-400">✓</span> 24/7 support
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  )
}

export default ErpSoftware