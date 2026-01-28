// import React, { useState, useRef } from "react";
// import { useUserContext } from "../../context/useContext";

// function ProfileImage({ onImageSelect }) {
//   const { data } = useUserContext();
//   const currentUser = data?.data;

//   // آدرس عکس فعلی از لاراول یا آواتار پیش‌فرض
//   const initialImage = currentUser?.image_url 
//     ? `http://127.0.0.1:8000/storage/${currentUser.image_url}` 
//     : `https://ui-avatars.com/api/?name=${currentUser?.username || 'User'}&background=0ea5e9&color=fff`;

//   const [preview, setPreview] = useState(null);
//   const fileInputRef = useRef(null);

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       onImageSelect(file); // ارسال فایل به کامپوننت پدر
//       const reader = new FileReader();
//       reader.onload = (event) => {
//         setPreview(event.target.result); // نمایش پیش‌نمایش در لحظه
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   return (
//     <div className="w-full md:w-[320px] flex flex-col items-center gap-6 border-r border-gray-100 pr-0 md:pr-12 order-2">
//       <input
//         type="file"
//         ref={fileInputRef}
//         onChange={handleImageChange}
//         accept="image/*"
//         className="hidden"
//       />
      
//       <div className="w-full aspect-square rounded-[2.5rem] overflow-hidden bg-gray-50 shadow-inner border border-gray-100">
//         <img
//           src={preview || initialImage}
//           alt="Profile"
//           className="w-full h-full object-cover"
//           onError={(e) => { e.target.src = "https://i.pravatar.cc/300"; }}
//         />
//       </div>
      
//       <button
//         type="button"
//         onClick={() => fileInputRef.current.click()}
//         className="w-full py-3 border-2 border-[#4d73ff] text-[#4d73ff] rounded-2xl font-bold hover:bg-blue-50 transition-colors"
//       >
//         بارگذاری مجدد
//       </button>
//     </div>
//   );
// }

// export default ProfileImage;
import React, { useState, useRef } from "react";
import { useUserContext } from "../../context/useContext";

function ProfileImage({ onImageSelect }) {
  const { data } = useUserContext();
  const currentUser = data?.data;

  const initialImage = currentUser?.image_url 
    ? `http://127.0.0.1:8000/storage/${currentUser.image_url}` 
    : `https://ui-avatars.com/api/?name=${currentUser?.username || 'User'}&background=0ea5e9&color=fff`;

  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageSelect(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreview(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full md:w-[320px] flex flex-col items-center gap-6 border-r border-gray-100 dark:border-white/20 pr-0 md:pr-12 order-2">
      <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
      
      <div className="w-full aspect-square rounded-[2.5rem] overflow-hidden bg-gray-50 dark:bg-gray-800 shadow-inner border border-gray-100 dark:border-white dark:border-2">
        <img
          src={preview || initialImage}
          alt="Profile"
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = "https://i.pravatar.cc/300"; }}
        />
      </div>
      
      <button
        type="button"
        onClick={() => fileInputRef.current.click()}
        className="w-full py-3 border-2 border-[#4d73ff] dark:border-white text-[#4d73ff] dark:text-white rounded-2xl font-bold hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
      >
        بارگذاری مجدد
      </button>
    </div>
  );
}

export default ProfileImage;