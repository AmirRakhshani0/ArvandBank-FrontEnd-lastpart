import React, { useState, useEffect } from 'react';

// --- داده‌های ثابت ---
const STATUS_OPTIONS = ['ناموفق', 'موفق'];
const CATEGORY_OPTIONS = [
  'دریافت سود', 'انتقال به سپرده', 'شارژ و قبض', 
  'برداشت', 'برداشت نقدی', 'واریز', 'خرید اینترنتی',
  'شارژ حساب', 'حمل و نقل', 'پس انداز و سرمایه'
];
const MONTHS = ["فروردین", "ادیبهشت", "خرداد", "تیر", "مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];

// --- کامپوننت پاپ‌آپ فیلتر (Dropdown Version) ---
const FilterModal = ({ isOpen, onClose, onApply, initialFilters }) => {
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [dateRange, setDateRange] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('تیر');

  useEffect(() => {
    if (isOpen && initialFilters) {
      setSelectedStatus(initialFilters.status || []);
      setSelectedCategories(initialFilters.categories || []);
      setDateRange(initialFilters.dateRange || null);
      setSelectedDay(initialFilters.day || null);
      if(initialFilters.month) setSelectedMonth(initialFilters.month);
    }
  }, [isOpen, initialFilters]);

  if (!isOpen) return null;

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) setList(list.filter(i => i !== item));
    else setList([...list, item]);
  };

  const handleReset = () => {
    setSelectedStatus([]);
    setSelectedCategories([]);
    setDateRange(null);
    setSelectedDay(null);
    setSelectedMonth('تیر');
  };

  const handleConfirm = () => {
    onApply({
      status: selectedStatus,
      categories: selectedCategories,
      dateRange: dateRange,
      day: selectedDay,
      month: selectedMonth
    });
    onClose();
  };

  return (
    <>
      {/* Overlay برای بستن فیلتر با کلیک بیرون */}
      <div className="fixed inset-0 z-40" onClick={onClose}></div>
      
      {/* تغییر از مودال به Dropdown absolute */}
      <div className="absolute top-full left-0 mt-2 z-50 bg-white dark:bg-gray-800 w-[340px] sm:w-[400px] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col transition-all animate-fadeIn" dir="rtl">
        
        {/* Header - فشرده‌تر شده */}
        <div className="p-4 pb-2 shrink-0">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-sm font-bold text-gray-900 dark:text-white">فیلتر پیشرفته</h2>
              <button onClick={handleReset} className="text-blue-500 text-[10px] hover:underline">حذف فیلترها</button>
            </div>
            <div className="border-t border-gray-100 dark:border-gray-700"></div>
        </div>

        {/* Content - بدون اسکرول */}
        <div className="px-4 pb-4 overflow-hidden">
            {/* 1. Date Section */}
            <div className="mb-4 mt-2">
                <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide text-[10px] mb-3">
                    {[{ id: 'today', label: 'امروز' }, { id: 'week', label: 'یک هفته' }, { id: 'month', label: 'یک ماه' }].map(t => (
                        <button 
                          key={t.id} 
                          onClick={() => setDateRange(t.id)}
                          className={`whitespace-nowrap px-3 py-1.5 rounded-full border transition-all ${dateRange === t.id ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'}`}
                        >
                          {t.label}
                        </button>
                    ))}
                </div>

                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-50 dark:bg-gray-700/30 rounded-xl p-2">
                      <div className="grid grid-cols-7 text-center text-gray-400 text-[8px] mb-1">
                          <span>ش</span><span>ی</span><span>د</span><span>س</span><span>چ</span><span>پ</span><span>ج</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium">
                          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                              <button
                                key={day}
                                onClick={() => { setSelectedDay(day); setDateRange('custom'); }}
                                className={`w-6 h-6 mx-auto flex items-center justify-center rounded-full transition-all ${selectedDay === day ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                              >
                                {day.toLocaleString('fa-IR')}
                              </button>
                          ))}
                      </div>
                  </div>

                  <div className="flex flex-col justify-between items-center w-10 py-2 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                      <div className="flex flex-col gap-2 text-[9px] font-medium h-full overflow-y-auto scrollbar-hide text-center">
                        {MONTHS.map(m => (
                          <div key={m} onClick={() => setSelectedMonth(m)} className={`cursor-pointer transition-all ${selectedMonth === m ? 'text-blue-600 font-bold border-r-2 border-blue-600 pr-1' : 'text-gray-400'}`}>
                            {m}
                          </div>
                        ))}
                      </div>
                  </div>
                </div>
            </div>

            {/* 2. Status & Category - فشرده سازی در یک ردیف یا گپ کمتر */}
            <div className="mb-3">
                <h3 className="text-[11px] font-bold text-gray-800 dark:text-gray-200 mb-2">وضعیت و دسته‌بندی</h3>
                <div className="flex flex-wrap gap-2 max-h-[120px] overflow-y-auto scrollbar-hide">
                    {STATUS_OPTIONS.map((item) => (
                        <button
                        key={item}
                        onClick={() => toggleSelection(item, selectedStatus, setSelectedStatus)}
                        className={`px-3 py-1 rounded-full border text-[10px] transition-all ${selectedStatus.includes(item) ? 'border-blue-500 text-blue-600 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-600 text-gray-500'}`}
                        >
                        {item}
                        </button>
                    ))}
                    {CATEGORY_OPTIONS.map((item) => (
                        <button
                        key={item}
                        onClick={() => toggleSelection(item, selectedCategories, setSelectedCategories)}
                        className={`px-3 py-1 rounded-full border text-[10px] transition-all ${selectedCategories.includes(item) ? 'border-indigo-500 text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30' : 'border-gray-200 dark:border-gray-600 text-gray-500'}`}
                        >
                        {item}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-700 mt-auto">
            <div className="flex gap-2">
                <button onClick={onClose} className="flex-1 text-gray-500 text-xs font-bold py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition">انصراف</button>
                <button onClick={handleConfirm} className="flex-1 bg-blue-600 text-white py-2 rounded-xl text-xs font-bold shadow-lg shadow-blue-200 dark:shadow-none">تایید</button>
            </div>
        </div>
      </div>
    </>
  );
};

const ActivityChart = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({}); 
  
  const filterCount = (activeFilters.status?.length || 0) + (activeFilters.categories?.length || 0) + (activeFilters.dateRange ? 1 : 0);

  const monthsLabel = ["خرداد", "اردیبهشت", "فروردین", "اسفند", "بهمن", "دی", "آذر", "آبان", "مهر", "شهریور", "مرداد", "تیر"];
  
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 dark:bg-gray-900 dark:border-gray-700 dark:text-white w-full max-w-[1400px] mx-auto mt-5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h2 className="text-lg font-bold">خلاصه فعالیت</h2>
        
        <div className="flex items-center gap-4 text-xs font-medium w-full sm:w-auto justify-end">
          <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                  <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></span> واریز
              </div>
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                  <span className="w-2.5 h-2.5 bg-cyan-400 rounded-full"></span> برداشت
              </div>
          </div>

          {/* Container برای دکمه و فیلتر */}
          <div className="relative">
            <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${filterCount > 0 ? 'bg-blue-50 text-blue-600 border-blue-200' : 'text-gray-500 hover:bg-gray-100 border-transparent'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
              فیلتر
              {filterCount > 0 && <span>({filterCount})</span>}
            </button>

            {/* فراخوانی فیلتر دقیقاً در اینجا برای موقعیت Absolute */}
            <FilterModal 
              isOpen={isFilterOpen} 
              onClose={() => setIsFilterOpen(false)} 
              onApply={(f) => setActiveFilters(f)}
              initialFilters={activeFilters}
            />
          </div>
        </div>
      </div>
      
      {/* Chart Section */}
      <div className="relative h-64 w-full pr-10">
        <div className="absolute right-0 top-0 bottom-6 w-10 flex flex-col justify-between text-[10px] text-gray-400 font-sans pl-2" dir="ltr">
          {[700, 500, 300, 100].map(val => <span key={val} className="text-right">{val.toLocaleString('fa-IR')}</span>)}
        </div>
        <div className="h-full w-full pb-6 pl-1">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 200" preserveAspectRatio="none">
              <path d="M0,150 C50,140 200,135 400,90 S700,140 1000,20" fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" />
              <path d="M0,100 C100,160 300,145 600,110 S900,150 1000,120" fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-800">
          {monthsLabel.map(m => <span key={m}>{m}</span>)}
        </div>
      </div>
    </div>
  );
};

export default ActivityChart;