// src/layouts/DashboardLayout.jsx
import React from "react";
import Header from "../Component/Header";
import SideBar from "../Component/SideBar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1 pt-6 pr-6">
        <SideBar />
        <main className="flex flex-col w-full max-w-[1400px] mx-auto px-4 gap-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
