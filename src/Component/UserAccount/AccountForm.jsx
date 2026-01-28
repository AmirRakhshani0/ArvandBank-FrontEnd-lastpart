// import React, { useState, useEffect } from "react";
// import { useUserContext } from "../../context/useContext";
// import axios from "axios";

// function AccountForm({ selectedFile }) {
//   const { data } = useUserContext();
//   const currentUser = data?.data;

//   const [formData, setFormData] = useState({ address: "", email: "",phone: "", });

//   useEffect(() => {
//     if (currentUser) {
//       setFormData({
//         address: currentUser.address || "",
//         email: currentUser.email || "",
//         phone: currentUser.phone || "",
//       });
//     }
//   }, [currentUser]);

// const handleSubmit = async (e) => {
//   e.preventDefault();
  
//   // ۱. دریافت توکن برای احراز هویت
//   const token = localStorage.getItem("user_token"); 

//   // ۲. آماده‌سازی دیتا (استفاده از FormData چون عکس داریم)
//   const dataToSend = new FormData();
//   dataToSend.append("address", formData.address);
//   dataToSend.append("email", formData.email);
//   dataToSend.append("phone", formData.phone);
  
//   // فایلی که از بخش ProfileImage به دست آمده
//   if (selectedFile) {
//     dataToSend.append("image_url", selectedFile);
//   }

//   try {
//     // ۳. ارسال درخواست به لاراول
//  const response = await axios.post(
//   `http://127.0.0.1:8000/v1/userprofile/${currentUser.id}/update`, 
//   dataToSend,
//   {
//     headers: {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "multipart/form-data",
//     },
//   }
// );

//     alert("اطلاعات با موفقیت در دیتابیس آپدیت شد!");
//     window.location.reload(); // برای نمایش اطلاعات جدید
//   } catch (error) {
//   // این خط به ما می‌گوید مشکل دقیقاً چیست (مثلاً ولیدیشن یا توکن)
//   console.log("ارور کامل:", error.response?.data); 
//   alert("خطا: " + (error.response?.data?.message || "مشکل در شبکه"));
//   }
// };

//   return (
//     <div className="flex-1 flex flex-col gap-8 order-1">
//       {/* انتخاب زبان */}
//       <div className="flex items-center justify-end flex-row-reverse gap-12">
//         <div className="flex items-center gap-8">
//           <label className="flex items-center gap-2 cursor-pointer">
//             <input type="radio" name="lang" className="w-4 h-4 accent-blue-600" />
//             <span className="text-gray-500 text-sm">English</span>
//             <img src="https://flagcdn.com/w20/gb.png" className="w-5 h-auto shadow-sm" alt="UK" />
//           </label>
//           <label className="flex items-center gap-2 cursor-pointer">
//             <input type="radio" name="lang" className="w-4 h-4 accent-blue-600" defaultChecked />
//             <span className="text-gray-800 text-sm font-bold">فارسی</span>
//             <img src="https://flagcdn.com/w20/ir.png" className="w-5 h-auto shadow-sm" alt="IR" />
//           </label>
//         </div>
//         <label className="text-gray-600 font-bold whitespace-nowrap">انتخاب زبان</label>
//       </div>

//       {/* فیلدها */}
//       <div className="space-y-6">
//         <InputGroup 
//     label="شماره تلفن همراه" 
//     value={formData.phone} // از استیت بخون
//     onChange={(v) => setFormData({...formData, phone: v})} // اجازه تغییر بده
//     dir="ltr" 
//   />
//         <InputGroup 
//           label="آدرس محل سکونت" 
//           value={formData.address} 
//           onChange={(v) => setFormData({...formData, address: v})} 
//           placeholder="آدرس خود را وارد کنید..."
//         />
//         <InputGroup 
//           label="آدرس الکترونیکی" 
//           value={formData.email} 
//           onChange={(v) => setFormData({...formData, email: v})} 
//           dir="ltr" 
//           type="email" 
//           placeholder="example@mail.com"
//         />
//       </div>

//       {/* دکمه تایید */}
//       <div className="flex justify-center mt-4 md:mr-32">
//         <button 
//           onClick={handleSubmit}
//           className="w-full max-w-[180px] py-3.5 bg-[#4d73ff] text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
//         >
//           تایید
//         </button>
//       </div>
//     </div>
//   );
// }

// function InputGroup({ label, value, onChange, placeholder, dir = "rtl", type = "text", readOnly = false }) {
//   return (
//     <div className="flex items-center justify-end flex-row-reverse gap-6">
//       <input
//         type={type}
//         value={value}
//         placeholder={placeholder}
//         onChange={(e) => onChange && onChange(e.target.value)}
//         dir={dir}
//         readOnly={readOnly}
//         className="w-full max-w-md p-3.5 bg-white border border-gray-200 rounded-2xl text-right text-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-blue-100"
//       />
//       <label className="w-32 text-gray-600 font-bold text-right text-sm">{label}</label>
//     </div>
//   );
// }

// export default AccountForm;
import React, { useState, useEffect } from "react";
import { useUserContext } from "../../context/useContext";
import axios from "axios";

function AccountForm({ selectedFile }) {
  const { data } = useUserContext();
  const currentUser = data?.data;

  const [formData, setFormData] = useState({ address: "", email: "", phone: "" });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        address: currentUser.address || "",
        email: currentUser.email || "",
        phone: currentUser.phone || "",
      });
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("user_token"); 
    const dataToSend = new FormData();
    dataToSend.append("address", formData.address);
    dataToSend.append("email", formData.email);
    dataToSend.append("phone", formData.phone);
    if (selectedFile) {
      dataToSend.append("image_url", selectedFile);
    }

    try {
      const response = await axios.post(
        `http://127.0.0.1:8000/v1/userprofile/${currentUser.id}/update`, 
        dataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("اطلاعات با موفقیت در دیتابیس آپدیت شد!");
      window.location.reload();
    } catch (error) {
      console.log("ارور کامل:", error.response?.data); 
      alert("خطا: " + (error.response?.data?.message || "مشکل در شبکه"));
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-8 order-1">
      <div className="flex items-center justify-end flex-row-reverse gap-12">
        <div className="flex items-center gap-8">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="lang" className="w-4 h-4 accent-blue-600" />
            <span className="text-gray-500 dark:text-gray-400 text-sm">English</span>
            <img src="https://flagcdn.com/w20/gb.png" className="w-5 h-auto shadow-sm" alt="UK" />
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="lang" className="w-4 h-4 accent-blue-600" defaultChecked />
            <span className="text-gray-800 dark:text-white text-sm font-bold">فارسی</span>
            <img src="https://flagcdn.com/w20/ir.png" className="w-5 h-auto shadow-sm" alt="IR" />
          </label>
        </div>
        <label className="text-gray-600 dark:text-white font-bold whitespace-nowrap">انتخاب زبان</label>
      </div>

      <div className="space-y-6">
        <InputGroup label="شماره تلفن همراه" value={formData.phone} onChange={(v) => setFormData({...formData, phone: v})} dir="ltr" />
        <InputGroup label="آدرس محل سکونت" value={formData.address} onChange={(v) => setFormData({...formData, address: v})} placeholder="آدرس خود را وارد کنید..." />
        <InputGroup label="آدرس الکترونیکی" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} dir="ltr" type="email" placeholder="example@mail.com" />
      </div>

      <div className="flex justify-center mt-4 md:mr-32">
        <button onClick={handleSubmit} className="w-full max-w-[180px] py-3.5 bg-[#4d73ff] dark:bg-gray-700 dark:border-white dark:border-2 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-all">
          تایید
        </button>
      </div>
    </div>
  );
}

function InputGroup({ label, value, onChange, placeholder, dir = "rtl", type = "text", readOnly = false }) {
  return (
    <div className="flex items-center justify-end flex-row-reverse gap-6">
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange && onChange(e.target.value)}
        dir={dir}
        readOnly={readOnly}
        className="w-full max-w-md p-3.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-white dark:border-2 rounded-2xl text-right text-gray-700 dark:text-white shadow-sm outline-none focus:ring-2 focus:ring-blue-100"
      />
      <label className="w-32 text-gray-600 dark:text-white font-bold text-right text-sm">{label}</label>
    </div>
  );
}

export default AccountForm;