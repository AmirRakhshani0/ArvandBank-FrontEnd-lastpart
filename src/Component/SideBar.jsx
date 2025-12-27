import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false); // استیت برای جمع شدن سایدبار
  const [openPayment, setOpenPayment] = useState(false);
  const [openSupport, setOpenSupport] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside
      className={`relative h-screen border-l border-gray-200 p-4 text-right transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20" : "w-60"
      }`}
      dir="rtl"
    >
      {/* دکمه جمع کننده (Toggle Button) */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -left-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm hover:bg-gray-50"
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

      {/* Dashboard */}
      <div className="mb-2 h-[2.5rem]">
        <Link to="/dashboard">
          <button
            className={`flex h-[2.5rem] w-full items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg text-sm font-light transition-all
              ${isActive("/dashboard") ? "bg-indigo-900 text-white" : "hover:bg-gray-100"}`}
          >
            <img
              src="images/svg-icons/chart-line.svg"
              alt="داشبورد"
              className={`h-4 w-4 shrink-0 ${isActive("/dashboard") ? "invert brightness-0" : ""}`}
            />
            {!isCollapsed && <span className="pr-[5px] text-xs">داشبورد</span>}
          </button>
        </Link>
      </div>

      {/* Account */}
      <div className="mb-2 h-[2.5rem]">
        <Link to="/dashboard/accounting">
          <button className={`flex h-[2.5rem] w-full items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg text-sm font-light transition-all ${isActive("/dashboard/accounting") ? "bg-gray-100" : "hover:bg-gray-100"}`}>
            <img src="images/svg-icons/Vector-1.svg" alt="مدیریت حساب" className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span className="pr-[5px] text-xs">مدیریت حساب</span>}
          </button>
        </Link>
      </div>

      {/* Payment Menu */}
      <div className="mb-2">
        <button
          onClick={() => !isCollapsed && setOpenPayment(!openPayment)}
          className="flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-light"
        >
          <div className="flex items-center space-x-2 space-x-reverse">
            <img src="images/svg-icons/Vector-2.svg" alt="پرداخت" className="h-4 w-4 shrink-0" />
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
          <div className="mt-1 space-y-3 rounded-lg bg-white px-10 py-2 text-right text-xs">
            <Link to="/dashboard/card-transfer" className="block text-gray-600 hover:text-blue-700">انتقال وجه</Link>
            <Link to="/dashboard/bill" className="block text-gray-600 hover:text-blue-700">خدمات قبوض</Link>
            <Link to="/dashboard/charge" className="block text-gray-600 hover:text-blue-700">خرید شارژ</Link>
          </div>
        )}
      </div>

      {/* Loan */}
 <div className="mb-2 h-[2.5rem]">
  <button 
    onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
    className="flex h-[2.5rem] w-full items-center space-x-2 space-x-reverse px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-light"
  >
    <img src="images/svg-icons/Vector-4.svg" alt="مدیریت وام" className="h-4 w-4 shrink-0" />
    {!isCollapsed && <span className="pr-[5px] text-xs">مدیریت وام</span>}
  </button>
</div>

      {/* Settings Menu */}
      <div className="mb-2">
        <button
          onClick={() => !isCollapsed && setOpenSettings(!openSettings)}
          className="flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-light"
        >
          <div className="flex items-center space-x-2 space-x-reverse">
            <img src="images/svg-icons/Vector-5.svg" alt="امنیت و تنظیمات" className="h-4 w-4 shrink-0" />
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
          <div className="mt-1 space-y-3 rounded-lg bg-white px-10 py-2 text-right text-xs">
            <Link to="/dashboard/user-account" className="block text-gray-600 hover:text-blue-700">تنظیمات حساب</Link>
            <Link to="/dashboard/notification" className="block text-gray-600 hover:text-blue-700">تنیمات اعلان ها</Link>
          </div>
        )}
      </div>

      {/* Support Menu */}
      <div className="mb-2">
        <button
          onClick={() => !isCollapsed && setOpenSupport(!openSupport)}
          className="flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-light"
        >
          <div className="flex items-center space-x-2 space-x-reverse">
            <img src="images/svg-icons/Vector-6.svg" alt="خدمات مشتریان" className="h-4 w-4 shrink-0" />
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
          <div className="mt-1 space-y-3 rounded-lg bg-white px-10 py-2 text-right text-xs">
            <Link to="/dashboard/faq" className="block text-gray-600 hover:text-blue-700">سوالات متداول</Link>
            <Link to="/dashboard/contact-us" className="block text-gray-600 hover:text-blue-700">ارتباط با ما</Link>
          </div>
        )}
      </div>
    </aside>
  );
}

export default SideBar;