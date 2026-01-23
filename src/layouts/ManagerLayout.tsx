import { useState } from "react";
import Footer from "../components/layout/Footer"
import Header from "../components/layout/Header";
import type { ManagerLayoutProp } from "../interface/ManagerLayoutProp"
import SideBar from "../components/layout/SideBar"
import SideBarRight from "../components/layout/SideBarRight";


const ManagerLayout = ({ children }: ManagerLayoutProp) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col text-gray-900">
      <Header/>
      <div className="flex flex-1">
        <SideBar open={sidebarOpen} onClose={() => setSidebarOpen(false)}/>
        <main className="flex-1 overflow-y-auto ">
          <div className="container mx-auto px-6 py-8 md:mt-8">{children}</div>
        </main>
        <SideBarRight/>
      </div>
      <Footer />
    </div>
  )
}

export default ManagerLayout