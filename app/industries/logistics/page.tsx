'use client';
import { IBanner } from "@/app/interfaces/banner";
import Banner from "../../components/Banner";

export default function LogisticsIndustry(){

     const bannerData:IBanner={
          imageShow: false,
          formShow: false,
          title:'Solutions for Transport and Logistics Companies'
        }

  return (
    <>
    {/* <Helmet>

    </Helmet> */}
    
    <Banner
    
      {...bannerData}
    
    />

    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        

        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Real-Time GPS Tracking for Live Visibility</h2>
        <p className="text-lg text-gray-700">
            <b>WOM Solutions </b>helps transport and logistics companies manage their operations smarter and faster. Our software brings together fleet management, real-time GPS tracking, warehouse and inventory control, procurement, billing, and mobile apps into one powerful platform.  </p>
          <p className="text-lg text-gray-700">
           With complete visibility into vehicles, drivers, warehouses, and finances, logistics businesses can reduce manual work, improve efficiency, and deliver on time with confidence.
        </p>
         <b>Operate smarter. Reduce costs. Grow faster with WOM Solutions.</b>
        </section>


        {/* Real-Time GPS Tracking */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Real-Time GPS Tracking for Live Visibility</h2>
          <p className="text-lg text-gray-700">
            Logistics companies use Real-Time GPS Tracking to monitor vehicle locations, routes, and delivery status. This helps improve route planning, provide accurate delivery updates to customers, and respond quickly to unexpected delays.
          </p>
          <p className="text-lg text-gray-700">
            Live tracking also improves driver accountability and operational control.
          </p>
        </section>

        {/* Warehouse & Inventory Management */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Warehouse & Inventory Management</h2>
          <p className="text-lg text-gray-700">
            WOM Solutions helps logistics companies manage warehouses and stock efficiently with Warehouse Management System and Inventory Management Software. Businesses can track incoming and outgoing goods, maintain accurate inventory records, and avoid overstocking or shortages.
          </p>
          <p className="text-lg text-gray-700">
            This ensures smooth coordination between transportation and warehousing operations.
          </p>
        </section>

        {/* Procurement & Vendor Management */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Procurement & Vendor Management</h2>
          <p className="text-lg text-gray-700">
            Transport and logistics companies use Procurement Management Software and Vendor Management System to manage suppliers, quotations, purchase orders, and approvals. Automated workflows reduce paperwork and ensure transparency in purchasing and vendor payments.
          </p>
          <p className="text-lg text-gray-700">
            Email notifications for approvals, amendments, and cancellations keep everyone informed in real time.
          </p>
        </section>

        {/* Billing and Finance Automation */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing and Finance Automation</h2>
          <p className="text-lg text-gray-700">
            With Billing and Finance Automation, logistics companies can automate invoicing, payment tracking, expense management, and financial reporting. This reduces billing errors, speeds up payment cycles, and improves cash flow visibility.
          </p>
          <p className="text-lg text-gray-700">
            The finance team can easily track receivables, payables, and operational costs from a centralized system.
          </p>
        </section>

        {/* Digital Vehicle & Driver Inspection Checklists */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Digital Vehicle & Driver Inspection Checklists</h2>
          <p className="text-lg text-gray-700">
            Transport companies use Digital Vehicle and Driver Inspection Checklist Mobile Apps to ensure safety and compliance before trips. Drivers can complete inspections using mobile devices, even in offline mode, and managers get instant access to inspection reports.
          </p>
          <p className="text-lg text-gray-700">
            This helps reduce breakdowns, improve safety, and maintain compliance records digitally.
          </p>
        </section>

        {/* Mobile App–Based Operations */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mobile App–Based Operations</h2>
          <p className="text-lg text-gray-700">
            WOM Solutions offers mobile app–based, 100% dynamic software that allows drivers, supervisors, and managers to access systems on the go. With multi-language support and offline functionality, the apps are easy to use for field teams.
          </p>
        </section>

        {/* Benefits Section */}
        <section className="bg-gray-50 p-8 rounded-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Benefits for Transport & Logistics Companies</h2>
          <p className="text-lg text-gray-700 mb-6">
            By using WOM Solutions, transport and logistics companies can:
          </p>
          <ul className="space-y-3 text-lg text-gray-700 list-disc pl-5">
            <li>Improve operational visibility and control</li>
            <li>Reduce manual work and paperwork</li>
            <li>Enhance fleet safety and efficiency</li>
            <li>Optimize warehouse and inventory operations</li>
            <li>Streamline procurement and billing processes</li>
            <li>Make faster, data-driven decisions</li>
          </ul>
        </section>

        {/* Why Choose Section */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Why Transport & Logistics Companies Choose WOM Solutions</h2>
          <p className="text-lg text-gray-700">
            Established in 2013, WOM Solutions delivers reliable, scalable, and easy-to-use software for transport and logistics businesses. Our solutions are built to handle real operational challenges and support business growth.
          </p>
          <p className="text-lg text-gray-700 font-semibold">
            With WOM Solutions, transport and logistics companies can operate smarter, faster, and more efficiently.
          </p>
        </section>
      </div>
    </div>

    </>
  )
}