




export const menuItems = [
  {
    id: 1,
    label: "Home",
    href: "/home",
  },
  {
    id: 2,
    label: "About Us",
    href: "/about",
  },
  {
    id: 3,
    label: "Services",
    submenu: [
      {
        name: "Transport & Logistics Management",
        description: "Transport and Logistics Management Software with eWay Bill",
        href: "/services/transportlogistics",
        items: [
          { title: "Transport Management Software (TMS)", href: "/services/tms" },
          { title: "GPS Tracking & Fleet Monitoring", href: "/services/gps-tracking" },
          { title: "eWay Bill Automation", href: "/services/eway-bill" },
          { title: "Route Planning & Optimization", href: "/services/route-planning" },
          { title: "Driver & Vehicle Management", href: "/services/driver-vehicle" },
          { title: "Freight Management System", href: "/services/freight" },
          { title: "Logistics Automation Software", href: "/services/logistics-automation" },
        ],
      },

      {
       name :"E Way Bill",
       description: "Warehouse and Inventory Management Software",
       href :'/services/ewaybill'
 
      },

      {
        name: "Warehouse  Management",
        description: "Warehouse and Inventory Management Software",
        href: "/services/warehouseinventory",
        items: [
          { title: "Warehouse Management System (WMS)", href: "/services/wms" },
          { title: "Inventory Tracking & Stock Control", href: "/services/inventory-tracking" },
          { title: "Barcode & QR Code Scanning", href: "/services/barcode-scanning" },
          { title: "Order & Dispatch Management", href: "/services/order-dispatch" },
          { title: "Space Utilization Planning", href: "/services/space-planning" },
          { title: "Multi-location Warehouse Control", href: "/services/multi-warehouse" },
        ],
      },
       {
        name:"Procurement Management System",
        description:"Streamlined procurement processes",
        href:"/services/procurementManagement",
      },
      {
        name: "Inventory Management Software",
        description: "Workflow Procurement Approval System",
        href: "/services/inventorymanagement",
        items: [
          { title: "Purchase Request & Approval System", href: "/services/purchase-approval" },
          { title: "Vendor Management System", href: "/services/vendor-management" },
          { title: "Automated PO Creation", href: "/services/po-creation" },
          { title: "Multi-step Approval Workflow", href: "/services/approval-workflow" },
          { title: "Budget & Cost Control Module", href: "/services/budget-control" },
        ],
      },

  

      {
       name:"Vendor Management Software",
       description:"Comprehensive vendor management solutions",
       href:"/services/vendormanagement",
      },

      //     {
      //  name:"Erp Software",
      //  description:"Erp Software ",
      //  href:"/services/erp-software"
      // },

      {
       name :"Real Time GPS Tracking",
       description:"Advanced real-time GPS tracking solutions",
       href:"/services/realtimegpstracking",
      },

      {
        name: "Project Management Software",
        description: "Project Management Software",
        href: "/services/projectmanagement",
        items: [
          { title: "Task Management", href: "/services/task-management" },
          { title: "Resource Allocation", href: "/services/resource-allocation" },
          { title: "Time Sheet & Work Logs", href: "/services/time-sheets" },
          { title: "Project Tracking Dashboard", href: "/services/project-dashboard" },
          { title: "Risk & Issue Management", href: "/services/risk-management" },
        ],
      },
      {
        name: "Fleet Management Software",
        description: "Real-time fleet tracking and monitoring",
        href: "/services/fleetmanagement",
        items: [
          { title: "Real-time GPS Tracking", href: "/services/gps-tracking" },
          { title: "Fuel Monitoring", href: "/services/fuel-monitoring" },
          { title: "Maintenance Reminders", href: "/services/maintenance" },
          { title: "Trip History Reports", href: "/services/trip-reports" },
          { title: "Driver Performance", href: "/services/driver-performance" },
        ],
      },
      {
        name: "Billing & Finance Automation",
        description: "Automated billing and financial management",
        href: "/services/billingfinance",
        items: [
          { title: "Automated Billing", href: "/services/automated-billing" },
          { title: "Ledger Integration", href: "/services/ledger-integration" },
          { title: "GST & e-Invoice", href: "/services/gst-einvoice" },
          { title: "Expense Tracking", href: "/services/expense-tracking" },
        ],
      },
      
      {
        name:"Vehicle Driven Inspection Services",
        description:"Comprehensive vehicle inspection solutions",
        href:"/services/vehicledriveninspection",
      }
    ],
  },
  {
    id: 4,
    label: "Industries",
    submenu: [
      { name: "Logistics & Transport Companies", href: "/industries/logistics" },
      { name: "Manufacturing & Industrial Units", href: "/industries/manufacturing" },
      { name: "FMCG & Retail", href: "/industries/fmcg" },
      { name: "E-commerce & Delivery Services", href: "/industries/ecommerce" },
      { name: "Construction & Real Estate", href: "/industries/construction" },
      { name: "Warehouse & Distribution Centers", href: "/industries/warehouse" },
      { name: "Pharma & Healthcare Supply Chain", href: "/industries/pharma" },
    ],
  },
  {
   id:5,
   label:"Contact Us",
   href:'/contact'
  },
  {
    id: 6,
    label:"Blog",
    href:"/blog",
  }
];
