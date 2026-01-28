import React, { useState } from "react";
import FAQSidebar from "../Component/FAQ/FAQSidebar";
import FAQItem from "../Component/FAQ/FAQItem";

const faqData = {
  "bank-card": [
    "چگونه می‌توانم رمز کارت بانکی خود را تغییر دهم؟",
    "چگونه می‌توانم کارت بانکی خود را مسدود کنم؟",
    "چه مدارکی برای دریافت کارت بانکی جدید نیاز است؟",
    "چگونه می‌توانم موجودی کارت بانکی خود را چک کنم؟"
  ],
  general: ["ساعت کاری شعب چگونه است؟", "نحوه استفاده از خودپرداز"],
  "open-account": ["شرایط افتتاح حساب جاری", "افتتاح حساب برای اتباع خارجی"],
  transactions: ["سقف انتقال وجه پایا", "پیگیری تراکنش ناموفق"],
  profile: ["تغییر شماره همراه", "ویرایش اطلاعات آدرس"],
  loan: ["وام ازدواج سال ۱۴۰۴", "شرایط ضامن کارمند"]
};

const staticAnswer = "برای انجام این کار، می‌توانید از اپلیکیشن بانک یا بخش تنظیمات در اینترنت بانک استفاده کنید. همچنین مراجعه به شعب بانک در ساعات اداری راه حل نهایی است.";

function FAQ() {
  const [currentCategory, setCurrentCategory] = useState("bank-card");
  const [openIndexes, setOpenIndexes] = useState([0]);

  const toggleItem = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [index]
    );
  };

  return (
    <div className="p-4 md:p-12 min-h-screen transition-colors duration-300" dir="rtl">
      {/* هدر صفحه */}
      <div className="max-w-6xl mx-auto flex items-center justify-start mb-10 gap-3">
        <div className="text-blue-900 dark:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-9 h-9">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-blue-900 dark:text-white">سوالات متداول</h1>
      </div>

      {/* باکس اصلی با استایل دارک درخواستی */}
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-white dark:border-2 flex flex-col md:flex-row overflow-hidden min-h-[600px] transition-all">
        
        {/* سایدبار */}
        <div className="w-full md:w-64 border-l border-gray-100 dark:border-white/20 bg-white dark:bg-gray-800 p-8 flex flex-col gap-8 order-1 transition-colors">
          <FAQSidebar
            currentCategory={currentCategory}
            onChangeCategory={(cat) => {
              setCurrentCategory(cat);
              setOpenIndexes([0]); 
            }}
          />
        </div>

        {/* محتوای سوالات */}
        <div className="flex-1 p-6 md:p-12 order-2 bg-white dark:bg-gray-900 transition-colors">
          <div className="space-y-4">
            {faqData[currentCategory].map((q, index) => (
              <FAQItem
                key={`${currentCategory}-${index}`}
                question={q}
                answer={staticAnswer}
                isActive={openIndexes.includes(index)}
                toggle={() => toggleItem(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQ;