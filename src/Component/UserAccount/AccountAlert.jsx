// import React, { useState } from "react";

// function AccountAlert() {
//   const [isVisible, setIsVisible] = useState(true);

//   if (!isVisible) return null;

//   return (
//     <div className="bg-[#f0f7ff] p-5 flex items-center justify-between flex-row-reverse border-b border-blue-50">
//       <button onClick={() => setIsVisible(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
//         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
//         </svg>
//       </button>
      
//       <div className="flex items-center gap-3 text-right justify-center">
//         <div className="text-[#1a73e8] text-[14px] leading-7 font-medium">
//           <span className="block font-bold">مشتری گرامی،</span>
//           اطلاعات نمایش داده شده شامل آخرین اطلاعات سامانه بانکی است و درخواست تغییرات پس از تایید شعبه اعمال می‌شود.
//         </div>
//         <div className="text-[#1a73e8] flex-shrink-0">
//           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-8 h-8">
//             <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12v-.008Z" />
//           </svg>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AccountAlert;
import React, { useState } from "react";

function AccountAlert() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#f0f7ff] dark:bg-gray-800 p-5 flex items-center justify-between flex-row-reverse border-b border-blue-50 dark:border-white/20 transition-colors">
      <button onClick={() => setIsVisible(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
      
      <div className="flex items-center gap-3 text-right justify-center">
        <div className="text-[#1a73e8] dark:text-blue-300 text-[14px] leading-7 font-medium">
          <span className="block font-bold">مشتری گرامی،</span>
          اطلاعات نمایش داده شده شامل آخرین اطلاعات سامانه بانکی است و درخواست تغییرات پس از تایید شعبه اعمال می‌شود.
        </div>
        <div className="text-[#1a73e8] dark:text-blue-300 flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12v-.008Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default AccountAlert;