'use client';
import { IBanner } from '@/app/interfaces/banner';
import Banner from '../../components/Banner'


export default function Ecommerce(){

    const bannerData:IBanner={
      imageShow: false,
      formShow: false,
      title:'Solutions for E-Commerce and Delivery Services'
    }

  return (
    <>
   {/* <Helmet >
   
         </Helmet> */}
         <Banner
         {...bannerData}
         />
         <div className="container mx-auto px-4 py-12">
           <div className="max-w-4xl mx-auto space-y-12">
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Solutions for E-Commerce and Delivery Services</h2>
               <p className="text-lg text-gray-700">
                E-commerce and delivery service businesses operate in a highly competitive and fast-moving environment where speed, accuracy, and visibility are essential. <b> WOM Solutions</b> provides smart software solutions that help e-commerce platforms and delivery service providers manage orders, inventory, warehouses, fleets, and billing efficiently from one centralized system.
                </p>
                   <p className="text-lg text-gray-700">
                Our solutions help businesses improve delivery timelines, reduce operational errors, and enhance customer satisfaction.   </p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How E-Commerce & Delivery Businesses Use WOM Solutions</h2>
               <p className="text-lg text-gray-700">
                E-commerce and delivery companies use WOM Solutions to manage the complete order-to-delivery lifecycle. From inventory availability and warehouse picking to last-mile delivery and billing, our software ensures smooth coordination between teams and systems. </p>
             </section>
   
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Inventory Management for Online Orders</h2>
               <p className="text-lg text-gray-700">
               With <b> Inventory Management Software</b>, e-commerce businesses can track product availability in real time across warehouses and fulfillment centers. This helps prevent overselling, reduce stock-outs, and ensure accurate order fulfillment.
               </p>
                <p className="text-lg text-gray-700">
                Real-time inventory updates also support faster order processing and better customer experience
                   </p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Warehouse Management for Faster Fulfillment</h2>
               <p className="text-lg text-gray-700">
          Using <b> Warehouse Management System Software</b>, e-commerce companies can manage order picking, packing, and dispatch efficiently. The system helps optimize storage, reduce fulfillment time, and improve order accuracy.
               </p>
                 <p className="text-lg text-gray-700">
                This ensures faster deliveries and smoother warehouse operations during high-order volumes.    </p>
             </section>
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fleet & Last-Mile Delivery Management</h2>
               <p className="text-lg text-gray-700">
              Delivery service providers and e-commerce businesses use <b> Fleet Management Software</b> and <b>Real-Time GPS Tracking</b>  to monitor delivery vehicles, plan optimal routes, and track deliveries in real time.
               </p>
                <p className="text-lg text-gray-700">
               This improves delivery performance, reduces fuel costs, and provides accurate delivery updates.</p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Procurement & Vendor Management</h2>
               <p className="text-lg text-gray-700">
                E-commerce businesses rely on multiple suppliers and service partners. With <b> Procurement Management Software</b> and <b> Vendor Management System</b>, companies can manage vendors, quotations, purchase orders, and approvals digitally.
               </p>
               <p className="text-lg text-gray-700">
                Automated workflows and notifications ensure transparency and timely procurement decisions.
               </p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing & Finance Automation</h2>
               <p className="text-lg text-gray-700">
                 With <b> Billing and Finance Automation</b>,  e-commerce and delivery companies  can automate invoicing, track payments, manage expenses, and generate financial reports easily. This improves cash flow visibility and reduces billing errors.
               </p>
             </section>
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mobile App–Based Operations</h2>
               <p className="text-lg text-gray-700">
                 WOM Solutions offers <b> mobile app–based, 100% dynamic software</b> that allows delivery agents, warehouse staff, and managers  to access systems on the go.  Offline and multi-language support ensures uninterrupted operations in all conditions.</p>
             </section>
   
             <section className="bg-gray-50 p-8 rounded-xl">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Benefits for E-Commerce & Delivery Services</h2>
               <p className="text-lg text-gray-700">
                 By using WOM Solutions, e-commerce and delivery businesses can:
                 </p>
                  <ul className="space-y-3 text-lg text-gray-700 list-disc pl-5">
                 <li>Improve order fulfillment speed and accuracy</li>
                 <li>Maintain real-time inventory and warehouse visibility</li>
                 <li>Optimize delivery routes and reduce delays
</li>
                 <li>Streamline procurement and billing processes
</li>
                 <li>Enhance customer satisfaction and operational efficiency
</li>
               </ul>
             </section>
   
   
           </div>
         </div>
   
       </>
  )
}
