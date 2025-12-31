'use client';
import { IBanner } from '@/app/interfaces/banner';
import Banner from '../../components/Banner'

export default function Pharma() {

   const bannerData:IBanner={
              imageShow: false,
              formShow: false,
              title:'Solutions for Pharma and Healthcare Supply Chain'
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
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Solutions for Pharma and Healthcare Supply Chain</h2>
            <p className="text-lg text-gray-700">
              The pharma and healthcare supply chain requires high accuracy, strict compliance, and timely delivery. <b> WOM Solutions </b> provides smart software solutions that help pharmaceutical companies, healthcare distributors, and medical suppliers manage inventory, warehouses, procurement, transportation, and billing efficiently. </p>
            <p className="text-lg text-gray-700">
              Our solutions are designed to ensure product availability, maintain traceability, and support safe and compliant supply chain operations. </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How Pharma & Healthcare Companies Use WOM Solutions</h2>
            <p className="text-lg text-gray-700">
              Pharma and healthcare businesses use WOM Solutions to manage the complete flow of medicines and medical supplies—from procurement and storage to distribution and delivery. Our software helps maintain transparency, reduce errors, and improve coordination across all supply chain activities.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Inventory Management for Medicines & Medical Supplies</h2>
            <p className="text-lg text-gray-700">
              With <b> Inventory Management Software, pharma</b> and <b> healthcare</b> companies can track stock levels of medicines, vaccines, and medical equipment in real time. This helps avoid stock shortages, reduce expiry-related losses, and ensure continuous product availability. </p>
            <p className="text-lg text-gray-700">
              Batch-wise tracking and accurate inventory records support better planning and compliance.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Warehouse Management for Safe Storage</h2>
            <p className="text-lg text-gray-700">
              Using <b> Warehouse Management System Software</b>, healthcare warehouses can manage inward, storage, picking, and outward movement of sensitive products efficiently. The system supports organized storage and helps maintain proper handling of medical products.</p>

            <p className="text-lg text-gray-700">
              This ensures safe storage and faster order fulfillment.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Procurement & Vendor Management</h2>
            <p className="text-lg text-gray-700">
              With <b> Warehouse Management System Software</b>, real estate and construction companies can manage inward, storage, and outward movement of materials efficiently. This helps maintain organized storage areas and ensures smooth material flow to project sites.
            </p>
          </section>
          

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fleet & Distribution Management</h2>
           <p className="text-lg text-gray-700">
              With <b> Fleet Management Software </b> and <b>Real-Time GPS Tracking </b> , healthcare distributors can track delivery vehicles in real time and ensure timely and secure delivery of medicines and medical supplies to hospitals, pharmacies, and clinics.
            </p>
            <p className="text-lg text-gray-700">
              This improves delivery reliability and operational visibility.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing & Finance Automation</h2>
            <p className="text-lg text-gray-700">
             With Billing and Finance Automation, pharma and healthcare companies can automate invoicing, track payments, manage expenses, and generate financial reports accurately. This reduces manual errors and improves financial control.   </p>
         
          </section>

         

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mobile App–Based Operations</h2>
            <p className="text-lg text-gray-700">
             WOM Solutions offers <b> mobile app–based, 100% dynamic software </b> that allows field teams, warehouse staff, and managers to access systems anytime, anywhere. Offline and multi-language support ensures smooth operations even in remote areas.  </p>

            

          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Benefits for Pharma & Healthcare Supply Chain
</h2>
            <p className="text-lg text-gray-700">
             By using WOM Solutions, pharma and healthcare businesses can:
            </p>

            <ul className="space-y-3 text-lg text-gray-700 list-disc pl-5">
              <li>Maintain accurate inventory and stock availability
</li>
              <li>Reduce expiry-related losses
              </li>
              <li>Improve warehouse efficiency and compliance

              </li>
              <li>Ensure timely and traceable deliveries
              </li>
              <li>Streamline procurement and billing processes
              </li>
            </ul>


          </section>


        </div>
      </div>


    </>
  )
}
