'use client';
import { IBanner } from '@/app/interfaces/banner';
import Banner from '../../components/Banner'

export default function WarehouseIndustry(){

     const bannerData:IBanner={
                imageShow: false,
                formShow: false,
                title:'Solutions for Pharma and Healthcare Supply ChainSolutions for Warehouse and Distribution Centers'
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
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Solutions for Warehouse and Distribution Centers</h2>
               <p className="text-lg text-gray-700">
                 Warehouse and distribution centers play a critical role in ensuring goods move smoothly from suppliers to customers. <b> WOM Solutions </b> provides smart software solutions that help warehouses and distribution centers manage inventory, storage, order fulfillment, transportation, and billing efficiently from one centralized platform.   </p>
               <p className="text-lg text-gray-700">
                Our solutions are designed to improve accuracy, speed, and visibility across warehouse and distribution operations.
                </p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How Warehouse & Distribution Centers Use WOM Solutions
</h2>
               <p className="text-lg text-gray-700">
                Warehouse and distribution centers use WOM Solutions to manage inbound and outbound operations, track inventory in real time, and coordinate transportation effectively. By digitizing daily tasks, businesses can reduce errors, improve productivity, and ensure timely order fulfillment.</p>
   
             </section>
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Inventory Management for Accurate Stock Control</h2>
               <p className="text-lg text-gray-700">
                 With <b> Inventory Management Software</b>, warehouses can track stock levels in real time, manage multiple locations, and avoid overstocking or stock shortages. Accurate inventory data helps improve planning and ensures the right products are always available for dispatch.
               </p>
               
             </section>
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Inventory & Material Management</h2>
               <p className="text-lg text-gray-700">
                 Construction projects require accurate tracking of materials such as cement, steel, tools, and equipment. Using <b> Inventory Management Software</b>, companies can monitor material availability across sites and warehouses, reducing wastage and shortages</p>
   
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Warehouse Management for Efficient Operations</h2>
               <p className="text-lg text-gray-700">
                 Using <b> Warehouse Management System Software</b>, distribution centers can manage inward, storage, picking, packing, and outward movement of goods efficiently. The system helps optimize space utilization, reduce handling errors, and speed up order processing.
               </p>
             </section>
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fleet & Distribution Management</h2>
               <p className="text-lg text-gray-700">
                For outbound deliveries, warehouse and distribution centers use <b> Fleet Management Software </b> and <b> Real-Time GPS Tracking </b> to monitor vehicle movement, plan optimal routes, and ensure on-time deliveries. This improves coordination between warehouse and transportation teams.
             </p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Procurement & Vendor Management</h2>
               <p className="text-lg text-gray-700">
                Warehouse operations rely on timely procurement of supplies and services. With <b> Procurement Management Software </b> and <b> Vendor Management System</b>, businesses can manage vendors, purchase orders, approvals, and payments digitally, ensuring transparency and cost control. </p>
             </section>
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing & Finance Automation</h2>
               <p className="text-lg text-gray-700">
                 With <b> Billing and Finance Automation</b>, construction and real estate companies can automate invoicing, track payments, manage expenses, and generate financial reports easily. This improves cash flow management and financial transparency.</p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mobile App–Based Warehouse Operations</h2>
               <p className="text-lg text-gray-700">
                WOM Solutions offers <b> mobile app–based, 100% dynamic software </b> that allows warehouse staff and supervisors to manage operations on the go. Offline and multi-language support ensures smooth functioning even in large or remote facilities.
               </p>
             </section>
   
             <section className="space-y-4">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Benefits for Warehouse & Distribution Centers</h2>
               <p className="text-lg text-gray-700">
               By using WOM Solutions, warehouses and distribution centers can:
               </p>
   
               <ul className="space-y-3 text-lg text-gray-700 list-disc pl-5">
                 <li>Improve inventory accuracy and control</li>
                 <li>Speed up order fulfillment and dispatch
                 </li>
                 <li>Reduce operational errors and manual work
                 </li>
                 <li>Improve coordination between warehouse and transport teams
                 </li>
                 <li>Gain real-time visibility into operations and costs
                 </li>
               </ul>
   
   
             </section>
   
   
           </div>
         </div>
   
   
       </>
   
  )
}
