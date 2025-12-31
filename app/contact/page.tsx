"use client";

import React, { useState } from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaBuilding } from 'react-icons/fa'
import { AnimatedSection } from '../components/AnimatedSection'
import Map from '../components/Map'
import { IBanner } from '../interfaces/banner'

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
const bannerData : IBanner={
    imageShow: true,
    formShow: false,
    title :'Our Commitment to Excellence',
    description:(<>
      <strong>WOM Solutions</strong> is a technology-driven company dedicated
              to simplifying logistics, transportation, warehouse, and inventory
              operations for businesses. We build smart, reliable, and easy-to-use
              software solutions that help organizations improve efficiency, reduce
              costs, and gain better control over their daily operations.
    </>),
    buttons:[
      { label: "Get In Touch", link: "/contact", },
            { label: "Our Services", link: "/services",  },
    ],
    
  }
  

  return (
    <>
  
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Right Column - Contact Form */}
            <div className="bg-white float-start rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h3>
                <p className="text-gray-600">Fill out the form below and we'll get back to you shortly</p>
              </div>

              <form  className="space-y-6">
                {/* Company Name Field */}
                <div className="group">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Company Name *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      
                      placeholder="Enter your company name"
                      required
                      className="w-full px-4 py-3 pl-12 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                    />
                    <div className="absolute left-4 top-3.5">
                      <FaBuilding className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Email Field */}
                <div className="group">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      
                      placeholder="your@email.com"
                      required
                      className="w-full px-4 py-3 pl-12 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                    />
                    <div className="absolute left-4 top-3.5">
                      <FaEnvelope className="w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Phone Field */}
                <div className="group">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      
                      placeholder="+91 98765 43210"
                      required
                      className="w-full px-4 py-3 pl-12 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                    />
                    <div className="absolute left-4 top-3.5">
                      <FaPhoneAlt className="w-5 h-5 text-gray-400 group-focus-within:text-green-500 transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Message Field */}
                <div className="group">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                   
                    placeholder="Tell us about your requirements..."
                    
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className={`w-full py-3 rounded-xl font-semibold text-white transition-all duration-300 transform hover:-translate-y-0.5 ${
                      isSubmitting 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : isSubmitted
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span className="font-medium">Sending...</span>
                        </>
                      ) : isSubmitted ? (
                        <>
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="font-medium">Message Sent!</span>
                        </>
                      ) : (
                        <>
                          <span className="font-medium">Send Message</span>
                          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </>
                      )}
                    </div>
                  </button>
                </div>

                {/* Privacy Note */}
                <div className="text-center pt-4 border-t border-gray-100">
                  <p className="text-gray-500 text-sm">
                    By submitting, you agree to our{' '}
                    <a href="/privacy" className="text-blue-600 hover:text-blue-700 font-medium">
                      Privacy Policy
                    </a>
                  </p>
                </div>
              </form>

              {/* Response Messages */}
              {isSubmitted && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-800">Message Sent Successfully!</h4>
                      <p className="text-green-600 text-sm">We'll contact you within 24 hours.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {/* Left Column - Contact Information */}
            <div className="space-y-8 float-end">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Ready to Transform your Business?
                  </span>
                </h2>
                <h3 className="text-3xl font-bold text-gray-800 mb-6">
                  Contact Us Today!
                </h3>
                <p className="text-gray-600 text-lg">
                  Get in touch with our experts to discuss how our solutions can transform your logistics operations.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Our Location</h4>
                    <address className="text-gray-600 not-italic leading-relaxed">
                      Nangli Jalib, Janakpuri,<br />
                      West Delhi, Delhi, 110018,<br />
                      India
                    </address>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center flex-shrink-0">
                    <FaPhoneAlt className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone Number</h4>
                    <a 
                      href="tel:+919812345678" 
                      className="text-gray-600 hover:text-blue-600 transition-colors text-lg font-medium"
                    >
                      +91 98123 45678
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email Address</h4>
                    <a 
                      href="mailto:sales@womsolutions.in" 
                      className="text-gray-600 hover:text-blue-600 transition-colors text-lg font-medium"
                    >
                      sales@womsolutions.in
                    </a>
                  </div>
                </div>

                {/* Company Info */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center flex-shrink-0">
                    <FaBuilding className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Map/Image Placeholder */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl mt-8">
                <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <div className="text-center text-white">
                    <FaMapMarkerAlt className="w-12 h-12 mx-auto mb-4" />
                    <p className="text-xl font-semibold">Our Location Map</p>
                    <p className="text-white/80">West Delhi, Delhi</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>

          
          </div>

          {/* Additional Info */}
          <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose WOM Solutions?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Fast Response</h4>
                <p className="text-gray-600 text-sm">Get response within 24 hours</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Expert Consultation</h4>
                <p className="text-gray-600 text-sm">Free consultation with industry experts</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Custom Solutions</h4>
                <p className="text-gray-600 text-sm">Tailored to your business needs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

<AnimatedSection className='h-1/2'>
  <Map/>
</AnimatedSection>

      </>
  )
}

export default ContactFormSection