import React, { useState, useRef } from "react";

function ProfileImage() {
  const [image, setImage] = useState("https://img.freepik.com/free-photo/portrait-young-man-with-dark-hair-beard-wearing-grey-t-shirt-isolated-beige-background_231208-11116.jpg");
  const [isCustom, setIsCustom] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
        setIsCustom(true);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full md:w-[320px] flex flex-col items-center gap-6 border-r border-gray-100 pr-0 md:pr-12 order-2">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageChange}
        accept="image/*"
        className="hidden"
      />
      
      <div className="w-full aspect-square rounded-[2.5rem] overflow-hidden bg-gray-50 shadow-inner border border-gray-100">
        <img
          src={image}
          alt="Profile"
          className={`w-full h-full object-cover ${!isCustom ? "grayscale-[20%]" : ""}`}
        />
      </div>
      
      <button
        onClick={() => fileInputRef.current.click()}
        className="w-full py-3 border-2 border-[#4d73ff] text-[#4d73ff] rounded-2xl font-bold hover:bg-blue-50 transition-colors"
      >
        بارگذاری مجدد
      </button>
    </div>
  );
}

export default ProfileImage;