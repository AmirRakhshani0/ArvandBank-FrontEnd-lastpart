import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Header() {
    const [searchTerm, setSearchTerm] = useState("");
    const [results, setResults] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false); // استیت نمایش اعلان‌ها
    const [activeTab, setActiveTab] = useState('new'); // استیت تب فعال در اعلان‌ها
    const navigate = useNavigate();

    const allServices = [
        { id: 1, title: "داشبورد", path: "/dashboard" },
        { id: 2, title: "انتقال وجه", path: "/dashboard/card-transfer" },
        { id: 3, title: "خدمات قبوض", path: "/dashboard/bill" },
        { id: 4, title: "خرید شارژ", path: "/dashboard/charge" },
        { id: 5, title: "مدیریت وام", path: "/dashboard/loan" },
        { id: 6, title: "تنظیمات حساب کاربری", path: "/dashboard/user-account" },
        { id: 7, title: "مدیریت اعلان", path: "/dashboard/notification" },
        { id: 8, title: "سوالات متداول", path: "/dashboard/faq" },
        { id: 9, title: "ارتباط با ما", path: "/dashboard/contact" },
    ];

    useEffect(() => {
        if (searchTerm.trim() === "") {
            setResults([]);
            return;
        }
        const filtered = allServices.filter(service =>
            service.title.includes(searchTerm)
        );
        setResults(filtered);
    }, [searchTerm]);

    const handleSelect = (path) => {
        navigate(path);
        setSearchTerm(""); 
    };

    return (
        <>
            <header className="header flex items-center justify-between px-4 py-7 border-b border-gray-200 bg-white relative z-50">
                <div className="flex items-center justify-around flex-row gap-8">
                    <div className="logo-section">
                        <img src="images/Logo.png" alt="Bank Logo" className="h-10" />
                    </div>

                    {/* بخش جستجو */}
                    <div className="search-section relative">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="جستجو"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="text-sm py-2 pr-10 pl-4 w-64 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 transition-all text-right"
                            />
                            <i className="fa-solid fa-magnifying-glass absolute right-3 top-3 text-gray-400"></i>
                        </div>
                        {results.length > 0 && (
                            <div className="absolute top-full right-0 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden min-w-[200px]">
                                {results.map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => handleSelect(item.path)}
                                        className="px-4 py-3 text-sm text-right hover:bg-blue-50 cursor-pointer border-b border-gray-50 last:border-none transition-colors"
                                    >
                                        {item.title}
                                    </div>
                                ))}
                            </div>
                        )}
                        {searchTerm && results.length === 0 && (
                            <div className="absolute top-full right-0 w-full mt-1 bg-white p-3 text-xs text-gray-400 text-right border border-gray-200 rounded-lg shadow-md">
                                نتیجه‌ای پیدا نشد
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center">
                    <div className="flex ml-4 relative">
                        <div onClick={() => navigate("/dashboard/user-account")} className="icon-wrapper settings cursor-pointer hover:opacity-80 transition-opacity">
                            <img src="images/svg-icons/setting.svg" alt="settings" className="h-10"  />
                        </div>
                        
                        {/* بخش آیکون اعلان با کلیک */}
                        <div 
                            className="icon-wrapper notification cursor-pointer hover:opacity-80 transition-opacity relative"
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <img src="images/svg-icons/bell.svg" alt="notification" className="h-10" />
                            {/* نقطه قرمز برای اعلان جدید (اختیاری) */}
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </div>

                        {/* مودال اعلان ها ی) */}
                        {showNotifications && (
                            <div className="absolute top-12 left-0 w-80 bg-white border border-gray-100 rounded-2xl shadow-2xl z-[60] overflow-hidden animate-in fade-in zoom-in duration-200">
                                <div className="p-4 text-right font-bold text-gray-800 border-b border-gray-50">
                                    اعلان ها
                                </div>
                                
                                {/* تب ها */}
                                <div className="flex border-b border-gray-100">
                                    <button 
                                        onClick={() => setActiveTab('new')}
                                        className={`flex-1 py-3 text-sm transition-all ${activeTab === 'new' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-400'}`}
                                    >
                                        پیام جدید
                                    </button>
                                    <button 
                                        onClick={() => setActiveTab('read')}
                                        className={`flex-1 py-3 text-sm transition-all ${activeTab === 'read' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-400'}`}
                                    >
                                        پیام خوانده شده
                                    </button>
                                </div>

                                {/* محتوا مطابق عکس */}
                                <div className="p-10 flex flex-col items-center justify-center min-h-[250px]">
                                    {activeTab === 'new' ? (
                                        <>
                                            <div className="relative mb-6">
                                                <img src="images/empty-box.png" alt="empty" className="w-24 opacity-40" />
                                                <div className="absolute -top-4 -right-2 w-3 h-3 bg-blue-300 rounded-full animate-pulse"></div>
                                                <div className="absolute top-4 -left-4 w-2 h-2 bg-blue-200 rounded-full"></div>
                                            </div>
                                            <p className="text-gray-500 text-sm text-center font-light">
                                                شما مورد جدیدی برای مشاهده ندارید
                                            </p>
                                        </>
                                    ) : (
                                        <p className="text-gray-400 text-xs italic">صندوق پیام‌های خوانده شده خالی است</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="profile-section flex items-center space-x-2 space-x-reverse">
                        <img src="https://i.pravatar.cc/40" alt="user" className="h-10 w-10 rounded-full border border-gray-100" />
                        <div className="user-info text-right">
                            <span className="block text-sm font-bold text-gray-700">نام کاربر</span>
                            <span style={{ fontSize: "0.69rem" }} className="block text-xs text-blue-500 mt-1">
                                نوع کاربر
                            </span>
                        </div>
                        <i className="fa-solid fa-chevron-down text-sm text-gray-500 px-5 cursor-pointer"></i>
                    </div>
                </div>
            </header>
            
            {/* لایه شفاف برای بستن مودال با کلیک روی صفحه */}
            {showNotifications && (
                <div 
                    className="fixed inset-0 z-[55]" 
                    onClick={() => setShowNotifications(false)}
                ></div>
            )}
        </>
    );
}

export default Header;