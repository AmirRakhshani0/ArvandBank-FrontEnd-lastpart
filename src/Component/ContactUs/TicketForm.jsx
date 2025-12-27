import React, { useRef, useState } from 'react';

const TicketForm = () => {
  const fileInputRef = useRef(null);
  
  // ۱. استیت برای مدیریت متن و موضوع
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });

  // ۲. استیت برای مدیریت استایل (Bold و جهت متن)
  const [style, setStyle] = useState({
    isBold: false,
    textAlign: 'right'
  });

  // تابع تغییر متن
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ۳. توابع نوار ابزار (Toolbar Functions)
  const toggleBold = () => setStyle(prev => ({ ...prev, isBold: !prev.isBold }));
  
  const handleFileClick = () => fileInputRef.current.click();

  const handleLinkClick = () => {
    const url = prompt("آدرس لینک را وارد کنید:", "https://");
    if (url) {
      setFormData(prev => ({ ...prev, message: prev.message + `\n[${url}]` }));
    }
  };

  const toggleAlign = () => {
    const aligns = ['right', 'center', 'left'];
    const nextAlign = aligns[(aligns.indexOf(style.textAlign) + 1) % 3];
    setStyle(prev => ({ ...prev, textAlign: nextAlign }));
  };

  return (
    <div className="w-full md:w-[60%] p-8 bg-white">
      <h2 className="text-lg font-bold text-gray-800 mb-8 text-right">ارسال تیکت</h2>
      
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        {/* انتخاب موضوع */}
        <div className="flex flex-row items-center gap-4">
          <label className="text-sm text-gray-600 min-w-[80px] text-right">موضوع</label>
          <div className="relative flex-1">
            <select 
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 px-4 text-gray-400 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 transition-all text-right"
            >
              <option value="">انتخاب کنید</option>
              <option value="1">پشتیبانی فنی</option>
              <option value="2">گزارش خطا</option>
            </select>
            <i className="fa-solid fa-chevron-down absolute left-4 top-4 text-gray-300 text-xs"></i>
          </div>
        </div>

        {/* ویرایشگر متن پیام */}
        <div className="flex flex-row items-start gap-4">
          <label className="text-sm text-gray-600 min-w-[80px] text-right mt-3">متن پیام</label>
          <div className="flex-1 border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-1 focus-within:ring-blue-400 transition-all">
            
            {/* نوار ابزار درخواستی شما - حالا با قابلیت کلیک */}
            <div className="bg-white border-b border-gray-100 p-2 flex flex-row-reverse items-center gap-3 text-gray-400">
                <button type="button" onClick={toggleBold} className={`hover:text-blue-500 px-1 ${style.isBold ? 'text-blue-600' : ''}`}>
                    <i className="fa-solid fa-font"></i>
                </button>
                
                <button type="button" onClick={handleFileClick} className="hover:text-blue-500 px-1">
                    <i className="fa-solid fa-paperclip"></i>
                </button>
                <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => alert("فایل انتخاب شد")} />

                <button type="button" onClick={handleLinkClick} className="hover:text-blue-500 px-1">
                    <i className="fa-solid fa-link"></i>
                </button>

                <div className="h-4 w-[1px] bg-gray-200"></div>

                <div className="flex items-center gap-1 cursor-pointer hover:text-blue-500" onClick={toggleAlign}>
                    <button type="button" className="px-1">
                        <i className="fa-solid fa-bars-staggered"></i>
                    </button>
                    <i className="fa-solid fa-chevron-down text-[10px] mr-1"></i>
                </div>
            </div>

            {/* محیط تایپ که استایل‌ها را از State می‌گیرد */}
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="تایپ نمایید" 
              style={{ 
                fontWeight: style.isBold ? 'bold' : 'normal',
                textAlign: style.textAlign 
              }}
              className="w-full h-40 p-4 text-sm focus:outline-none resize-none transition-all"
            ></textarea>
          </div>
        </div>

        {/* دکمه‌ها */}
        <div className="flex flex-row items-center justify-start gap-4 pr-[96px]">
          <button type="button" className="bg-[#5677ff] hover:bg-blue-700 text-white font-medium py-2.5 px-12 rounded-xl transition-all shadow-md">
            ارسال
          </button>
          <button type="button" onClick={() => setFormData({subject:'', message:''})} className="border border-gray-300 text-gray-600 py-2.5 px-12 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all">
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketForm;