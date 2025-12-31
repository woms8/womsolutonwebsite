'use client';
import { IBanner } from '@/app/interfaces/banner';
import Banner from '../../components/Banner'

export default function Manufacturing() {
   const bannerData:IBanner={
            imageShow: false,
            formShow: false,
            title:'Solutions for Manufacturing and Industrial Units'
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

          {/* How Manufacturing & Industrial Units Use WOM Solutions */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Solutions for Manufacturing and Industrial Units</h2>
            <p className="text-lg text-gray-700">
              Manufacturing and industrial units need smooth coordination between production, inventory, procurement, and logistics.
              <b> WOM Solutions </b> provides smart and reliable software that helps manufacturers manage daily operations efficiently while reducing manual work and errors.
          </p>
           <p className="text-lg text-gray-700">
            Our solutions are designed to bring clarity, control, and transparency to complex industrial processes.
           </p>
          </section>


          {/* How Manufacturing & Industrial Units Use WOM Solutions */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How Manufacturing & Industrial Units Use WOM Solutions</h2>
            <p className="text-lg text-gray-700">
              Manufacturing companies use WOM Solutions to manage raw materials, production planning, vendor procurement, warehouses, and finished goods movement from one centralized system. This helps teams stay aligned and ensures operations run smoothly without delays.
            </p>
          </section>

          {/* Inventory & Warehouse Management */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Inventory & Warehouse Management</h2>
            <p className="text-lg text-gray-700">
              With Inventory Management Software and Warehouse Management System Software, manufacturers can track raw materials, work-in-progress, and finished goods in real time. This helps avoid stock shortages, reduce excess inventory, and maintain accurate records across warehouses.
            </p>
          </section>

          {/* Procurement & Vendor Management */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Procurement & Vendor Management</h2>
            <p className="text-lg text-gray-700">
              Manufacturing units use Procurement Management Software and Vendor Management System to manage suppliers, quotations, purchase orders, and approvals digitally. Automated approval workflows and email notifications ensure faster decisions and better cost control.
            </p>
          </section>

          {/* Cost Control & Project Estimation */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Cost Control & Project Estimation</h2>
            <p className="text-lg text-gray-700">
              For engineering and industrial units, Project Cost Estimation Software helps estimate production and project costs using vendor quotations and procurement data. This improves budget planning and reduces unexpected expenses.
            </p>
          </section>

          {/* Billing & Finance Automation */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing & Finance Automation</h2>
            <p className="text-lg text-gray-700">
              With Billing and Finance Automation, manufacturing companies can automate invoicing, track payments, manage expenses, and generate financial reports easily. This improves cash flow visibility and simplifies financial operations.
            </p>
          </section>

          {/* Fleet & Logistics Support */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fleet & Logistics Support</h2>
            <p className="text-lg text-gray-700">
              Manufacturers handling inbound raw materials and outbound finished goods use Fleet Management Software and Real-Time GPS Tracking to track vehicle movement, plan routes, and ensure timely deliveries.
            </p>
          </section>

          {/* Mobile App–Based Operations */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mobile App–Based Operations</h2>
            <p className="text-lg text-gray-700">
              WOM Solutions offers mobile app–based, 100% dynamic software that allows supervisors and teams to access systems anytime, anywhere. With multi-language and offline support, operations continue smoothly even in remote locations.
            </p>
          </section>

          {/* Benefits Section */}
          <section className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Benefits for Manufacturing & Industrial Units</h2>
            <p className="text-lg text-gray-700 mb-6">
              By using WOM Solutions, manufacturing businesses can:
            </p>
            <ul className="space-y-3 text-lg text-gray-700 list-disc pl-5">
              <li>Improve production planning and efficiency</li>
              <li>Maintain accurate inventory and warehouse records</li>
              <li>Streamline procurement and vendor processes</li>
              <li>Reduce operational delays and manual errors</li>
              <li>Gain better visibility into costs and performance</li>
            </ul>
          </section>
        </div>
      </div>

    </>
  )
}