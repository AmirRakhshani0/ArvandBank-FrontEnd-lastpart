import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openPayment, setOpenPayment] = useState(false);
  const [openSupport, setOpenSupport] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside
      className={`relative dark:bg-gray-900 h-screen border-l border-gray-200 p-4 text-right transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20" : "w-60"
      }`}
      dir="rtl"
    >
      {/* دکمه جمع کننده (Toggle Button) */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -left-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm hover:bg-gray-50 z-50"
      >
        <svg
          className={`h-4 w-4 transition-transform duration-300 ${isCollapsed ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dashboard - طبق کد خودت */}
      <div className="mb-2 h-[2.5rem]  dark:text-white dark:hover:text-gray-900">
        <Link to="/dashboard">
          <button
            className={`flex h-[2.5rem] w-full items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg text-sm font-light transition-all
              ${isActive("/dashboard") ? "bg-indigo-900 text-white shadow-md" : "hover:bg-gray-100"}`}
          >
            <img
              src="/images/svg-icons/chart-line.svg"
              alt="داشبورد"
              className={`h-4 w-4 shrink-0 ${isActive("/dashboard") ? "invert brightness-0" : ""}`}
            />
            {!isCollapsed && <span className="pr-[5px] text-xs">داشبورد</span>}
          </button>
        </Link>
      </div>

      {/* Account Management - اصلاح شده مثل داشبورد */}
      <div className="mb-2 h-[2.5rem] dark:text-white dark:hover:text-gray-900">
        <Link to="/dashboard/accountmanagment">
          <button 
            className={`flex h-[2.5rem] w-full items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg text-sm font-light transition-all 
              ${isActive("/dashboard/accounting") ? "bg-indigo-900 text-white shadow-md" : "hover:bg-gray-100"}`}
          >
            <img 
              src="/images/svg-icons/Vector-1.svg" 
              alt="مدیریت حساب" 
              className={`h-4 w-4 shrink-0 ${isActive("/dashboard/accountmanagment") ? "invert brightness-0" : ""}`} 
            />
            {!isCollapsed && <span className="pr-[5px] text-xs font-medium">مدیریت حساب</span>}
          </button>
        </Link>
      </div>

      {/* Payment Menu */}
      <div className="mb-2 dark:text-white dark:hover:text-gray-900">
        <button
          onClick={() => !isCollapsed && setOpenPayment(!openPayment)}
          className="flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-light"
        >
          <div className="flex items-center space-x-2 space-x-reverse">
            <img src="/images/svg-icons/Vector-2.svg" alt="پرداخت" className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span className="pr-[5px] text-xs">پرداخت</span>}
          </div>
          {!isCollapsed && (
            <svg
              className={`h-4 w-4 transition-transform duration-300 text-gray-400 ${openPayment ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 15l-7-7-7 7" />
            </svg>
          )}
        </button>

        {!isCollapsed && openPayment && (
          <div className="mt-1 space-y-3 rounded-lg bg-gray-50/50 px-10 py-2 text-right text-xs dark:bg-gray-700 ">
            <Link to="/dashboard/card-transfer" className="dark:text-white dark:hover:text-gray-400   block text-gray-600 hover:text-indigo-700 transition-colors">انتقال وجه</Link>
            <Link to="/dashboard/bill" className="dark:text-white dark:hover:text-gray-400   block text-gray-600 hover:text-indigo-700 transition-colors">خدمات قبوض</Link>
            <Link to="/dashboard/charge" className="dark:text-white dark:hover:text-gray-400  block text-gray-600 hover:text-indigo-700 transition-colors">خرید شارژ</Link>
          </div>
        )}
      </div>

      {/* Loan */}
  <div className="mb-2 h-[2.5rem] dark:text-white dark:hover:text-gray-900">
  <Link to="/dashboard/loanstatus">
    <button 
      className={`flex h-[2.5rem] w-full items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg text-sm font-light transition-all 
        ${isActive("/dashboard/loanstatus") ? "bg-indigo-900 text-white shadow-md" : "hover:bg-gray-100"}`}
    >
      {/* استفاده از SVG به جای IMG برای کنترل بهتر رنگ در حالت فعال */}
      <svg 
        className={`h-4 w-4 shrink-0 ${isActive("/dashboard/loanstatus") ? "text-white" : "text-gray-500"}`} 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>

      {!isCollapsed && (
        <span className="pr-[10px] text-xs font-medium">وضعیت وام</span>
      )}
    </button>
  </Link>
</div>

      {/* Settings Menu */}
      <div className="mb-2 dark:text-white dark:hover:text-gray-900">
        <button
          onClick={() => !isCollapsed && setOpenSettings(!openSettings)}
          className="flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-light"
        >
          <div className="flex items-center space-x-2 space-x-reverse">
            <img src="/images/svg-icons/Vector-5.svg" alt="امنیت و تنظیمات" className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span className="pr-[5px] text-xs">امنیت و تنظیمات</span>}
          </div>
          {!isCollapsed && (
            <svg
              className={`h-4 w-4 transition-transform duration-300 text-gray-400 ${openSettings ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 15l-7-7-7 7" />
            </svg>
          )}
        </button>

        {!isCollapsed && openSettings && (
          <div className="mt-1 space-y-3 rounded-lg bg-gray-50/50 px-10 py-2 text-right text-xs dark:bg-gray-700 ">
            <Link to="/dashboard/user-account" className="dark:text-white dark:hover:text-gray-400 block text-gray-600 hover:text-indigo-700 transition-colors">تنظیمات حساب</Link>
            <Link to="/dashboard/notification" className="dark:text-white dark:hover:text-gray-400 block text-gray-600 hover:text-indigo-700 transition-colors">تنظیمات اعلان‌ها</Link>
          </div>
        )}
      </div>

      {/* Support Menu */}
      <div className="mb-2 dark:text-white dark:hover:text-gray-900">
        <button
          onClick={() => !isCollapsed && setOpenSupport(!openSupport)}
          className="flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-light"
        >
          <div className="flex items-center space-x-2 space-x-reverse">
            <img src="/images/svg-icons/Vector-6.svg" alt="خدمات مشتریان" className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span className="pr-[5px] text-xs">خدمات مشتریان</span>}
          </div>
          {!isCollapsed && (
            <svg
              className={`h-4 w-4 transition-transform duration-300 text-gray-400 ${openSupport ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 15l-7-7-7 7" />
            </svg>
          )}
        </button>

        {!isCollapsed && openSupport && (
          <div className="mt-1 space-y-3 rounded-lg bg-gray-50/50 px-10 py-2 text-right text-xs dark:bg-gray-700">
            <Link to="/dashboard/faq" className="dark:text-white dark:hover:text-gray-400 block text-gray-600 hover:text-indigo-700 transition-colors">سوالات متداول</Link>
            <Link to="/dashboard/contact-us" className="dark:text-white dark:hover:text-gray-400 block text-gray-600 hover:text-indigo-700 transition-colors">ارتباط با ما</Link>
          </div>
        )}
      </div>
    </aside>
  );
}

export default SideBar;