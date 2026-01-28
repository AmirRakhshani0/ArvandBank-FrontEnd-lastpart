import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserContext } from "../context/useContext";

function Header() {
    const { data } = useUserContext();
    const navigate = useNavigate();
    const currentUser = data?.data;

    const [searchTerm, setSearchTerm] = useState("");
    const [results, setResults] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfilePopup, setShowProfilePopup] = useState(false);
    const [darkMode, setDarkMode] = useState(localStorage.theme === 'dark');
    const [activeTab, setActiveTab] = useState('new');

    // ثبت زمان دقیق ورود (اصلاح شده برای پایداری بیشتر)
    const [loginTime, setLoginTime] = useState("");
    useEffect(() => {
        let storedTime = sessionStorage.getItem("entry_log");
        if (!storedTime) {
            const now = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
            const date = new Date().toLocaleDateString('fa-IR');
            storedTime = `${date} ساعت ${now}`;
            sessionStorage.setItem("entry_log", storedTime);
        }
        setLoginTime(storedTime);
    }, []);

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

    // منطق جستجو (بهینه شده)
    useEffect(() => {
        if (searchTerm.trim() === "") {
            setResults([]);
            return;
        }
        const filtered = allServices.filter(service => service.title.includes(searchTerm));
        setResults(filtered);
    }, [searchTerm]);

    const handleSelect = (path) => {
        navigate(path);
        setSearchTerm(""); 
    };

    // مدیریت دارک مود (با اصلاح تداخل‌های احتمالی)
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.theme = 'dark';
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.theme = 'light';
        }
    }, [darkMode]);

    const handleLogout = () => {
        localStorage.clear();
        sessionStorage.clear();
        navigate("/login");
    };

    return (
        <>
            <header className="header flex items-center justify-between px-6 py-4 border-b bg-white dark:bg-gray-900 text-black dark:text-gray-200 border-gray-200 dark:border-white dark:border-b-2 relative z-50 transition-all duration-300">
                
                {/* سمت راست: لوگو و جستجو */}
                <div className="flex items-center gap-8">
                    <div className="logo-section cursor-pointer" onClick={() => navigate("/dashboard")}>
                        <img src="/images/Logo.png" alt="Bank Logo" className="h-10 dark:brightness-110" />
                    </div>

                    <div className="search-section relative hidden md:block">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="جستجو در خدمات..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="text-sm py-2 pr-10 pl-4 w-72 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-right bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-white text-gray-700 dark:text-white"
                            />
                            <i className="bi bi-search absolute right-3 top-2.5 text-gray-400 dark:text-white"></i>
                        </div>
                        
                        {/* نتایج جستجو */}
                        {results.length > 0 && (
                            <div className="absolute top-full right-0 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white rounded-xl shadow-2xl overflow-hidden z-[70]">
                                {results.map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => handleSelect(item.path)}
                                        className="px-4 py-3 text-sm text-right hover:bg-blue-50 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-50 dark:border-gray-700 last:border-none transition-colors dark:text-white"
                                    >
                                        {item.title}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* سمت چپ: ابزارها و پروفایل */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center">
                        {/* تنظیمات */}
                        <div onClick={() => navigate("/dashboard/user-account")} className="icon-wrapper cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition-all">
                            <img src="/images/svg-icons/setting.svg" alt="settings" className="h-7 w-7 dark:invert" />
                        </div>
                        
                        {/* اعلان ها */}
                        <div 
                            className="icon-wrapper relative cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition-all"
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <img src="/images/svg-icons/bell.svg" alt="notification" className="h-7 w-7 dark:invert" />
                            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>

                            {/* مودال اعلان ها */}
                            {showNotifications && (
                                <div className="absolute top-14 left-0 w-80 bg-white dark:bg-gray-900 border border-gray-100 dark:border-white dark:border-2 rounded-2xl shadow-2xl z-[60] overflow-hidden animate-in fade-in zoom-in duration-200">
                                    <div className="p-4 text-right font-bold text-gray-800 dark:text-white border-b border-gray-50 dark:border-white/10">اعلان ها</div>
                                    <div className="flex border-b border-gray-100 dark:border-white/10">
                                        <button onClick={(e) => {e.stopPropagation(); setActiveTab('new')}} className={`flex-1 py-3 text-sm ${activeTab === 'new' ? 'text-blue-600 dark:text-white border-b-2 border-blue-600 dark:border-white font-bold' : 'text-gray-400'}`}>پیام جدید</button>
                                        <button onClick={(e) => {e.stopPropagation(); setActiveTab('read')}} className={`flex-1 py-3 text-sm ${activeTab === 'read' ? 'text-blue-600 dark:text-white border-b-2 border-blue-600 dark:border-white font-bold' : 'text-gray-400'}`}>خوانده شده</button>
                                    </div>
                                    <div className="p-8 flex flex-col items-center justify-center min-h-[200px]">
                                        <div className="relative mb-4">
                                            <i className={`bi ${activeTab === 'new' ? 'bi-envelope-paper' : 'bi-mailbox'} text-5xl text-gray-200 dark:text-gray-700`}></i>
                                        </div>
                                        <p className="text-gray-500 dark:text-gray-400 text-sm text-center">
                                            {activeTab === 'new' ? "مورد جدیدی یافت نشد" : "تاریخچه پیام‌ها خالی است"}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* بخش پروفایل */}
                    <div className="profile-section flex items-center pr-4 mr-2 border-r border-gray-200 dark:border-white/20 relative">
                        <div className="flex items-center cursor-pointer gap-3" onClick={() => setShowProfilePopup(!showProfilePopup)}>
                            <div className="user-info text-right hidden sm:block">
                                <span className="block text-sm font-bold text-gray-800 dark:text-white">
                                    {currentUser?.username || "کاربر مهمان"}
                                </span>
                                <span className="block text-[10px] text-blue-500 font-medium">کاربر سطح طلایی</span>
                            </div>
                            <img 
                                src={currentUser?.image_url ? `http://127.0.0.1:8000/storage/${currentUser.image_url}` : "https://ui-avatars.com/api/?name=User"} 
                                alt="user" 
                                className="h-10 w-10 rounded-full border-2 border-blue-100 dark:border-white object-cover"
                            />
                            <i className={`bi bi-chevron-down text-xs text-gray-400 transition-transform ${showProfilePopup ? 'rotate-180' : ''}`}></i>
                        </div>

                        {/* پاپ‌آپ حساب کاربری */}
                        {showProfilePopup && (
                            <div className="absolute top-full left-0 mt-4 w-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white dark:border-2 rounded-2xl shadow-2xl z-[100] overflow-hidden animate-in slide-in-from-top-2 duration-200">
                                
                                <div className="px-4 py-4 border-b border-gray-50 dark:border-white/10 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <i className="bi bi-clock-history text-blue-500 dark:text-white text-lg"></i>
                                        <span className="text-xs font-bold dark:text-white">آخرین ورود:</span>
                                    </div>
                                    <span className="text-[10px] text-gray-400 dark:text-gray-300 font-mono">{loginTime}</span>
                                </div>

                                <div className="px-4 py-4 border-b border-gray-50 dark:border-white/10 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors" onClick={() => setDarkMode(!darkMode)}>
                                    <div className="flex items-center gap-3">
                                        <i className={`bi ${darkMode ? 'bi-moon-stars-fill' : 'bi-brightness-high'} text-blue-500 dark:text-white text-lg`}></i>
                                        <span className="text-xs font-bold dark:text-white">حالت تاریک</span>
                                    </div>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors border dark:border-white ${darkMode ? 'bg-blue-600' : 'bg-gray-200'}`}>
                                        <div className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full transition-all ${darkMode ? 'left-1' : 'left-5'}`}></div>
                                    </div>
                                </div>

                                <div className="px-4 py-4 border-b border-gray-50 dark:border-white/10 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors dark:text-white" onClick={() => {navigate("/dashboard/faq"); setShowProfilePopup(false);}}>
                                    <i className="bi bi-patch-question text-blue-500 dark:text-white text-lg"></i>
                                    <span className="text-xs font-bold">سوالات متداول</span>
                                </div>

                                <div className="px-4 py-4 flex items-center gap-3 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500 transition-colors" onClick={handleLogout}>
                                    <i className="bi bi-box-arrow-right text-lg"></i>
                                    <span className="text-xs font-bold">خروج ایمن</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>
            
            {/* لایه محافظ برای بستن مودال‌ها با کلیک روی فضای خالی */}
            {(showNotifications || showProfilePopup) && (
                <div className="fixed inset-0 z-[45] bg-black/5 dark:bg-black/20" onClick={() => {setShowNotifications(false); setShowProfilePopup(false);}}></div>
            )}
        </>
    );
}

export default Header;