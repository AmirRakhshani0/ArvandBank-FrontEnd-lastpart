import React, { useRef, useState } from 'react';

const TicketForm = () => {
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });

  const [style, setStyle] = useState({
    isBold: false,
    textAlign: 'right'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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
    <div className="w-full md:w-[60%] p-8 bg-white dark:bg-gray-900 transition-colors">
      <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-8 text-right">ارسال تیکت</h2>
      
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        {/* انتخاب موضوع */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <label className="text-sm text-gray-600 dark:text-white min-w-[80px] text-right font-bold">موضوع</label>
          <div className="relative flex-1 w-full">
            <select 
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full appearance-none bg-white dark:bg-gray-700 border border-gray-200 dark:border-white dark:border-2 rounded-xl py-3 px-4 text-gray-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all text-right"
            >
              <option value="">انتخاب کنید</option>
              <option value="1">پشتیبانی فنی</option>
              <option value="2">گزارش خطا</option>
            </select>
            <i className="fa-solid fa-chevron-down absolute left-4 top-4 text-gray-400 dark:text-white text-xs pointer-events-none"></i>
          </div>
        </div>

        {/* ویرایشگر متن پیام */}
        <div className="flex flex-col md:flex-row items-start gap-4">
          <label className="text-sm text-gray-600 dark:text-white min-w-[80px] text-right mt-3 font-bold">متن پیام</label>
          <div className="flex-1 w-full border border-gray-200 dark:border-white dark:border-2 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-400 transition-all">
            
            {/* Toolbar */}
            <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-white/20 p-2 flex flex-row-reverse items-center gap-4 text-gray-400 dark:text-white">
                <button type="button" onClick={toggleBold} title="Bold" className={`hover:text-blue-500 transition-colors ${style.isBold ? 'text-blue-600 dark:text-blue-400' : ''}`}>
                    <i className="fa-solid fa-font"></i>
                </button>
                
                <button type="button" onClick={handleFileClick} title="Attachment" className="hover:text-blue-500 transition-colors">
                    <i className="fa-solid fa-paperclip"></i>
                </button>
                <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => alert("فایل انتخاب شد")} />

                <button type="button" onClick={handleLinkClick} title="Add Link" className="hover:text-blue-500 transition-colors">
                    <i className="fa-solid fa-link"></i>
                </button>

                <div className="h-4 w-[1px] bg-gray-300 dark:bg-white/30"></div>

                <div className="flex items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors" onClick={toggleAlign}>
                    <button type="button" className="px-1">
                        <i className="fa-solid fa-bars-staggered"></i>
                    </button>
                    <i className="fa-solid fa-chevron-down text-[10px]"></i>
                </div>
            </div>

            <textarea 
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="تایپ نمایید..." 
              style={{ 
                fontWeight: style.isBold ? 'bold' : 'normal',
                textAlign: style.textAlign 
              }}
              className="w-full h-40 p-4 text-sm bg-white dark:bg-gray-700 text-gray-700 dark:text-white focus:outline-none resize-none transition-all"
            ></textarea>
          </div>
        </div>

        {/* دکمه‌ها */}
        <div className="flex flex-row items-center justify-start gap-4 md:pr-[96px]">
          <button type="button" className="bg-[#5677ff] dark:bg-gray-700 hover:bg-blue-700 dark:hover:bg-gray-600 text-white font-bold py-2.5 px-12 rounded-xl transition-all shadow-md dark:border-white dark:border-2 active:scale-95">
            ارسال تیکت
          </button>
          <button type="button" onClick={() => setFormData({subject:'', message:''})} className="border border-gray-300 dark:border-white/50 text-gray-600 dark:text-gray-300 py-2.5 px-12 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketForm;