'use client';
import { IBanner } from '@/app/interfaces/banner';
import Banner from '../../components/Banner'

export default function Construction() {

  const bannerData:IBanner={
    imageShow: false,
    formShow: false,
    title:'Construction & Real Estate'
  }

  return (

    <>

      {/* <Helmet>

      </Helmet> */}

      <Banner
        {...bannerData}    />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Solutions for Construction & Real Estate Companies</h2>
            <p className="text-lg text-gray-700">
              Construction and real estate businesses manage multiple projects, vendors, materials, and on-site operations at the same time. <b> WOM Solutions </b> provides smart software solutions that help construction and real estate companies streamline operations, control costs, and maintain better visibility across projects.
            </p>
            <p className="text-lg text-gray-700">
              Our solutions help reduce manual work, improve coordination, and ensure projects are completed on time and within budget.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How Construction & Real Estate Companies Use WOM Solutions</h2>
            <p className="text-lg text-gray-700">
              Construction and real estate companies use WOM Solutions to manage procurement, inventory, project costs, fleet movement, and billing from one centralized system. This helps teams stay aligned across sites, offices, and vendors.   </p>

          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Procurement & Vendor Management</h2>
            <p className="text-lg text-gray-700">
              With <b>Procurement Management Software </b>  and <b> Vendor Management System</b>, construction companies can manage suppliers, material quotations, purchase orders, approvals, and payments digitally. Automated approval workflows and email notifications improve transparency and reduce delays.
            </p>
            <p className="text-lg text-gray-700">
              This ensures timely material procurement and better vendor coordination.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Inventory & Material Management</h2>
            <p className="text-lg text-gray-700">
              Construction projects require accurate tracking of materials such as cement, steel, tools, and equipment. Using <b> Inventory Management Software</b>, companies can monitor material availability across sites and warehouses, reducing wastage and shortages</p>

          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Warehouse & Site Storage Management</h2>
            <p className="text-lg text-gray-700">
              With <b> Warehouse Management System Software</b>, real estate and construction companies can manage inward, storage, and outward movement of materials efficiently. This helps maintain organized storage areas and ensures smooth material flow to project sites.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fleet & Equipment Tracking</h2>
            <p className="text-lg text-gray-700">
              Construction and real estate businesses use <b>Fleet Management Software </b>  and <b> Real-Time GPS Tracking </b> to track vehicles, machinery, and equipment movement. This improves route planning, reduces idle time, and ensures timely delivery of materials to sites.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Project Cost Estimation & Control</h2>
            <p className="text-lg text-gray-700">
              Using <b> Project Cost Estimation Software</b>, companies can estimate project costs accurately using vendor quotations and procurement data. This helps control budgets, track expenses, and avoid cost overruns.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing & Finance Automation</h2>
            <p className="text-lg text-gray-700">
              With <b> Billing and Finance Automation</b>, construction and real estate companies can automate invoicing, track payments, manage expenses, and generate financial reports easily. This improves cash flow management and financial transparency.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mobile App–Based On-Site Operations</h2>
            <p className="text-lg text-gray-700">
              WOM Solutions offers <b> mobile app–based, 100% dynamic software </b> that allows site supervisors and managers to update data in real time. Offline support ensures operations continue smoothly even at remote construction sites.

            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Benefits for Construction & Real Estate Companies</h2>
            <p className="text-lg text-gray-700">
              By using WOM Solutions, construction and real estate businesses can:
            </p>

            <ul className="space-y-3 text-lg text-gray-700 list-disc pl-5">
              <li>Improve project visibility and control</li>
              <li>Reduce material wastage and cost overruns
              </li>
              <li>Streamline procurement and vendor management
              </li>
              <li>Track fleet and equipment efficiently
              </li>
              <li>Improve billing accuracy and financial planning
              </li>
            </ul>


          </section>


        </div>
      </div>


    </>


  )
}
