'use client';
import Banner from "../../components/Banner";
import { FaCheckCircle, FaMobileAlt, FaTruck, FaWarehouse, FaClipboardCheck, FaShieldAlt, FaChartLine, FaGlobe } from "react-icons/fa";
import { AnimatedSection } from "../../components/AnimatedSection";
import { IBanner } from "@/app/interfaces/banner";
import vehicles from '@/app/images/vehicleins.gif'

export default function VehicleDrivenInspection() {


    const bannerData:IBanner={
        title:'Vehicle Driven Inspection Services',
        description:"'WOM Solutions offers comprehensive Vehicle Driven Inspection Services to ensure your fleet's compliance, safety, and efficiency.'",
        imageShow: true,
        formShow: false,
        image:vehicles,
        buttons:[
             { label: "Get In Touch", link: "/contact",  },
             { label: "Request Demo", link: "/request-demo", },
        ]
    }

    return (
        <>
            {/* SEO */}
            {/* <Helmet>
                <title>Vehicle Driven Inspection Services | WOM Solutions</title>
                <meta
                    name="description"
                    content="WOM Solutions provides Vehicle Driven Inspection Services to ensure compliance, safety, and efficiency in fleet management. Our expert inspections help identify issues early and maintain vehicle performance."
                />
            </Helmet> */}

            {/* Banner with Animation */}
            <AnimatedSection animation="fadeUp" delay={0.3} duration={0.8}>
                <Banner
                {...bannerData}
                />
            </AnimatedSection>

            {/* Main Content Container */}
            <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
                
                {/* What is Vehicle Driven Inspection */}
                <AnimatedSection animation="slideLeft" delay={0.4} duration={0.9}>
                    <section className="py-12 md:py-16">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Digital Vehicle Inspection Checklist Mobile App
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <p className="text-lg text-gray-700 mb-4">
                                    The <span className="font-semibold text-blue-700">Digital Vehicle Inspection Checklist Mobile App</span> is designed specifically for <span className="font-semibold">trucks and cars</span>, helping fleet operators and warehouses carry out vehicle inspections in a simple and digital way.
                                </p>
                                <p className="text-lg text-gray-700 mb-4">
                                    The checklist includes <span className="font-semibold">30 - 35 inspection questions</span>, ensuring that every important vehicle component is checked before loading or trip assignment.
                                </p>
                                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                                    <p className="text-gray-800">
                                        This mobile application is ideal for <span className="font-semibold">trucking fleet management companies and warehouses</span> that follow multi-level inspection checklists to maintain safety, reduce breakdown risks, and ensure smooth operations.
                                    </p>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-xl shadow-lg">
                                <div className="text-blue-600 text-4xl mb-4">
                                    <FaMobileAlt />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">App Highlights</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                                        <span className="text-gray-700">30-35 comprehensive inspection questions</span>
                                    </li>
                                    <li className="flex items-start">
                                        <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                                        <span className="text-gray-700">Works for both trucks and cars</span>
                                    </li>
                                    <li className="flex items-start">
                                        <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                                        <span className="text-gray-700">Simple digital workflow</span>
                                    </li>
                                    <li className="flex items-start">
                                        <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                                        <span className="text-gray-700">Pre-loading and pre-trip inspections</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                {/* Designed for Trucking Fleets and Warehouses */}
                <AnimatedSection animation="slideRight" delay={0.5} duration={0.9}>
                    <section className="py-12 md:py-16 bg-gray-50 rounded-2xl px-6 md:px-8 mb-12">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Designed for Trucking Fleets and Warehouses
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                            <div className="bg-white p-6 rounded-xl shadow-md">
                                <div className="text-blue-600 text-2xl mb-4">
                                    <FaTruck />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-3">Multi-Platform Support</h3>
                                <p className="text-gray-700">
                                    Built using <span className="font-semibold">web and mobile technologies</span>, supporting <span className="font-semibold">Android, iOS, and web-based platforms</span>.
                                </p>
                            </div>
                            
                            <div className="bg-white p-6 rounded-xl shadow-md">
                                <div className="text-blue-600 text-2xl mb-4">
                                    <FaGlobe />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-3">Bilingual Support</h3>
                                <p className="text-gray-700">
                                    Available in <span className="font-semibold">English and Hindi</span>, making it easy for drivers and operators to use comfortably.
                                </p>
                            </div>
                            
                            <div className="bg-white p-6 rounded-xl shadow-md">
                                <div className="text-blue-600 text-2xl mb-4">
                                    <FaWarehouse />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-3">Offline & Online</h3>
                                <p className="text-gray-700">
                                    Works in both <span className="font-semibold">offline and online modes</span>, with automatic data sync when connected.
                                </p>
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                {/* Key Application Details */}
                <AnimatedSection animation="slideLeft" delay={0.6} duration={0.9}>
                    <section className="py-12 md:py-16">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Key Application Details
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    {[
                                        { label: "Minimum Order Quantity", value: "1 Unit" },
                                        { label: "Brand", value: "Web-based" },
                                        { label: "Development Platform", value: "Android" },
                                        { label: "Technology", value: "Web, Android, and iOS" },
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-start border-b border-gray-100 pb-4">
                                            <div className="bg-blue-100 text-blue-700 rounded-full p-2 mr-4">
                                                <FaCheckCircle className="text-sm" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">{item.label}</p>
                                                <p className="text-gray-700">{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { label: "Service Type", value: "Truck and Car Checklist Mobile Application" },
                                        { label: "Service Mode", value: "Offline and Online" },
                                        { label: "Service Availability", value: "Immediate" },
                                        { label: "Usage/Application", value: "Mobile Application" },
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-start border-b border-gray-100 pb-4">
                                            <div className="bg-blue-100 text-blue-700 rounded-full p-2 mr-4">
                                                <FaCheckCircle className="text-sm" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">{item.label}</p>
                                                <p className="text-gray-700">{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                {/* Digital Driver Inspection Checklist */}
                <AnimatedSection animation="slideRight" delay={0.7} duration={0.9}>
                    <section className="py-12 md:py-16 bg-gray-50 rounded-2xl px-6 md:px-8 mb-12">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Digital Driver Inspection Checklist Mobile App
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <p className="text-lg text-gray-700 mb-4">
                                    The <span className="font-semibold text-blue-700">Digital Driver Inspection Checklist Mobile App</span> is a modern solution that helps ensure <span className="font-semibold">driver compliance and vehicle safety</span>.
                                </p>
                                <p className="text-lg text-gray-700 mb-6">
                                    It enables drivers to perform inspections electronically, covering all required safety and operational checkpoints before starting a trip.
                                </p>
                                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
                                    <p className="text-gray-800">
                                        This system replaces traditional paper-based inspection methods with a faster and more reliable digital workflow.
                                    </p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Inspection Coverage</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <FaShieldAlt className="text-blue-500 mt-1 mr-3" />
                                        <span className="text-gray-700">Brake system checks</span>
                                    </li>
                                    <li className="flex items-start">
                                        <FaShieldAlt className="text-blue-500 mt-1 mr-3" />
                                        <span className="text-gray-700">Lighting and signal verification</span>
                                    </li>
                                    <li className="flex items-start">
                                        <FaShieldAlt className="text-blue-500 mt-1 mr-3" />
                                        <span className="text-gray-700">Tire condition and pressure</span>
                                    </li>
                                    <li className="flex items-start">
                                        <FaShieldAlt className="text-blue-500 mt-1 mr-3" />
                                        <span className="text-gray-700">Fluid level inspections</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                {/* Improve Safety and Compliance */}
                <AnimatedSection animation="fadeUp" delay={0.8} duration={0.9}>
                    <section className="py-12 md:py-16">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Improve Safety and Compliance
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-blue-50 to-gray-50 p-8 rounded-xl shadow-lg">
                            <p className="text-lg text-gray-700 mb-6">
                                The digital checklist includes important inspection items such as <span className="font-semibold">brakes, lights, tires, and fluid levels</span>, helping transportation companies maintain fleet integrity and comply with safety regulations.
                            </p>
                            <p className="text-lg text-gray-700">
                                All inspections are recorded digitally, making reporting and follow-ups easier for fleet managers.
                            </p>
                        </div>
                    </section>
                </AnimatedSection>

                {/* Efficient Reporting */}
                <AnimatedSection animation="slideLeft" delay={0.9} duration={1.0}>
                    <section className="py-12 md:py-16 bg-gray-50 rounded-2xl px-6 md:px-8 mb-12">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Efficient Reporting and Maintenance Support
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <p className="text-lg text-gray-700 mb-4">
                                    Inspection data is stored securely and can be accessed instantly by management teams.
                                </p>
                                <p className="text-lg text-gray-700">
                                    This helps streamline <span className="font-semibold">maintenance planning</span>, reduce manual reporting, and ensure issues are addressed before they impact operations.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-lg">
                                <div className="text-blue-600 text-3xl mb-4">
                                    <FaChartLine />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-3">Benefits</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-center">
                                        <span className="text-green-500 mr-2">•</span>
                                        <span>Instant data access</span>
                                    </li>
                                    <li className="flex items-center">
                                        <span className="text-green-500 mr-2">•</span>
                                        <span>Streamlined maintenance planning</span>
                                    </li>
                                    <li className="flex items-center">
                                        <span className="text-green-500 mr-2">•</span>
                                        <span>Reduced manual reporting</span>
                                    </li>
                                    <li className="flex items-center">
                                        <span className="text-green-500 mr-2">•</span>
                                        <span>Proactive issue resolution</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                {/* Technology and Application Support */}
                <AnimatedSection animation="slideRight" delay={1.0} duration={1.0}>
                    <section className="py-12 md:py-16">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Technology and Application Support
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <p className="text-lg text-gray-700 mb-6 text-center">
                                Like the vehicle checklist app, the driver inspection app is:
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {[
                                    { icon: <FaGlobe />, text: "Web-based and mobile-friendly" },
                                    { icon: <FaMobileAlt />, text: "Available on Android, iOS, and web platforms" },
                                    { icon: <FaGlobe />, text: "Supported in English and Hindi" },
                                    { icon: <FaClipboardCheck />, text: "Operable in offline and online modes" },
                                ].map((item, index) => (
                                    <div key={index} className="bg-blue-50 p-4 rounded-lg text-center">
                                        <div className="text-blue-600 text-2xl mb-2">
                                            {item.icon}
                                        </div>
                                        <p className="text-gray-800">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                {/* Why Choose WOM Solutions */}
                <AnimatedSection animation="scale" delay={1.1} duration={1.0}>
                    <section className="py-12 md:py-16 mb-12">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Why Choose WOM Solutions?
                            </h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 md:p-12 shadow-2xl">
                            <div className="max-w-3xl mx-auto text-center">
                                <p className="text-xl mb-6">
                                    <span className="font-bold">WOM Solutions</span>, established in <span className="font-bold">2013</span>, delivers reliable and practical mobile applications for fleet and operational management.
                                </p>
                                <p className="text-xl">
                                    Our digital inspection solutions are built to improve safety, compliance, and efficiency while remaining easy to use for drivers and operators.
                                </p>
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
                    </section>
                </AnimatedSection>
            </div>
        </>
    );
}