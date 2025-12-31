'use client';
import { IBanner } from '@/app/interfaces/banner';
import Banner from '../../components/Banner'

export default function Fmcg() {
  
   const bannerData:IBanner={
        imageShow: false,
        formShow: false,
        title:'Solutions for FMCG and Retail Businesses'
      }


  return (


    <>
      {/* <Helmet

      >

      </Helmet> */}
      <Banner
      {...bannerData}
      
      />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Solutions for FMCG and Retail Businesses</h2>
            <p className="text-lg text-gray-700">
              FMCG and retail businesses operate in a fast-paced environment where inventory accuracy, timely distribution, and cost control are critical.<b> WOM Solutions</b> provides smart software solutions that help FMCG and retail companies manage inventory, warehouses, procurement, logistics, and billing efficiently from one centralized platform.  </p>
            <p className="text-lg text-gray-700">
              Our solutions are designed to improve operational visibility, reduce manual work, and support smooth day-to-day business operations.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Solutions for FMCG and Retail Businesses</h2>
            <p className="text-lg text-gray-700">
              FMCG and retail companies use WOM Solutions to manage high-volume products, fast stock movement, and multiple locations with ease. From supplier procurement to store-level inventory and delivery tracking, our software helps businesses stay organized and responsive to market demand.
            </p>
          </section>


          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Inventory Management for Fast-Moving Goods</h2>
            <p className="text-lg text-gray-700">
              With <b> Inventory Management Software</b>, FMCG and retail businesses can track stock levels in real time across warehouses and stores. This helps avoid stock-outs, reduce overstocking, and ensure popular products are always available to customers.<br />
              Accurate inventory data supports better demand planning and faster replenishment.

            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Warehouse Management for Efficient Operations</h2>
            <p className="text-lg text-gray-700">
              Using <b> Warehouse Management System Software</b>, retail and FMCG companies can manage inward, storage, picking, and outward movement of goods efficiently. The system helps optimize space, speed up order fulfillment, and reduce handling errors. <br />
              This ensures smooth coordination between warehouses, distributors, and retail outlets.

            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Procurement & Vendor Management</h2>
            <p className="text-lg text-gray-700">
              FMCG and retail businesses rely on multiple suppliers. With <b>Procurement Management Software</b> and <b> Vendor Management System</b>, companies can manage vendor details, quotations, purchase orders, approvals, and payments digitally.  <br />
              Automated workflows and email notifications improve transparency and reduce delays in procurement.

            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fleet & Distribution Management</h2>
            <p className="text-lg text-gray-700">
              For distribution and last-mile delivery, FMCG and retail companies use <b> Fleet Management Software</b> and <b> Real-Time GPS Tracking</b> to monitor vehicle movement, optimize routes, and ensure timely deliveries to stores and distributors. <br />
              This improves delivery performance and reduces transportation costs.

            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing & Finance Automation</h2>
            <p className="text-lg text-gray-700">
              With <b> Billing and Finance Automation</b>, FMCG and retail businesses can automate invoicing, track payments, manage expenses, and generate financial reports easily. This improves cash flow visibility and reduces billing errors.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mobile App–Based Operations</h2>
            <p className="text-lg text-gray-700">
              WOM Solutions offers <b> mobile app–based, 100% dynamic software</b> that allows store managers, warehouse staff, and field teams to access systems on the go. With multi-language and offline support, daily operations continue smoothly even in remote locations. </p>
          </section>

          <section className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Benefits for FMCG & Retail Businesses</h2>
            <p className="text-lg text-gray-700">
              By using WOM Solutions, FMCG and retail companies can: </p>
            <ul className="space-y-3 text-lg text-gray-700 list-disc pl-5">
              <li>Maintain accurate and real-time inventory</li>
              <li>Improve warehouse and distribution efficiency</li>
              <li>Streamline procurement and vendor processes</li>
              <li>Ensure timely deliveries and better customer satisfaction</li>
              <li>Reduce operational costs and manual errors</li>
            </ul>
          </section>


        </div>
      </div>

    </>
  )
}
