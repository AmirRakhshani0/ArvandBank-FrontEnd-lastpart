// import React from "react";
// import AccountAlert from "../Component/UserAccount/AccountAlert";
// import AccountForm from "../Component/UserAccount/AccountForm";
// // خط ProfileImage از اینجا حذف شد چون در فرم وجود دارد

// function UserAccount() {
//   return (
//     <div className="p-4 md:p-12 min-h-screen " dir="rtl">
//       {/* هدر صفحه */}
//       <div className="max-w-6xl mx-auto flex items-center justify-start mb-8 gap-3">
//         <h1 className="text-2xl font-bold text-[#2d4379] text-right">تنظیمات حساب کاربری</h1>
//         <div className="text-[#2d4379]">
//           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
//           </svg>
//         </div>
//       </div>

//       {/* بدنه اصلی */}
//       <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
//         <AccountAlert />
        
//         <div className="p-8 md:p-12">
//           {/* فقط فرم را نگه می‌داریم. 
//              چیدمان عکس و فیلدها را در فایل AccountForm مدیریت کردیم 
//           */}
//           <AccountForm />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default UserAccount;
import React, { useState } from "react";
import AccountAlert from "../Component/UserAccount/AccountAlert";
import AccountForm from "../Component/UserAccount/AccountForm";
import ProfileImage from "../Component/UserAccount/ProfileImage";

function UserAccount() {
  // استیت مشترک برای نگه داشتن فایل انتخابی
  const [selectedFile, setSelectedFile] = useState(null);

  return (
    <div className="p-4 md:p-12 min-h-screen " dir="rtl">
      {/* هدر صفحه */}
      <div className="max-w-6xl mx-auto flex items-center justify-start mb-8 gap-3">
        <h1 className="text-2xl font-bold text-[#2d4379] text-right">تنظیمات حساب کاربری</h1>
        <div className="text-[#2d4379]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
        </div>
      </div>

      {/* بدنه اصلی */}
      <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <AccountAlert />
        
        <div className="p-8 md:p-12 flex flex-col md:flex-row gap-12">
          {/* ارسال فایل انتخابی به فرم برای دکمه تایید */}
          <AccountForm selectedFile={selectedFile} />
          
          {/* دریافت فایل از بخش عکس */}
          <ProfileImage onImageSelect={(file) => setSelectedFile(file)} />
        </div>
      </div>
    </div>
  );
}

export default UserAccount;