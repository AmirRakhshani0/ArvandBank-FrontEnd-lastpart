import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ModernLoader = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // تایمر ۴ ثانیه‌ای برای حداقل زمان نمایش
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 40000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  // تنظیمات انیمیشن کانتینر اصلی
  const containerVariants = {
    initial: { scale: 0.5, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1, 
      transition: { duration: 0.5 } 
    },
    exit: { 
      scale: 1.5, 
      opacity: 0, 
      filter: "blur(10px)", // افکت بلور شدن هنگام خروج
      transition: { duration: 0.8, ease: "anticipate" } 
    }
  };

  // تنظیمات حرکت مربع‌ها
  // ما از keyframes برای ایجاد یک حرکت چرخشی و جابجایی دقیق استفاده می‌کنیم
  const boxTransition = {
    duration: 3, // سرعت کلی انیمیشن
    repeat: Infinity,
    ease: "easeInOut",
    times: [0, 0.2, 0.5, 0.8, 1] // زمان‌بندی دقیق مراحل حرکت
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader-overlay"
          className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center bg-white"
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* کانتینر چرخان کلی */}
          <motion.div
            className="relative grid h-16 w-16 grid-cols-2 gap-2"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            {/* مربع ۱: بالا چپ */}
            <motion.div
              className="h-7 w-7 rounded-md bg-blue-800 shadow-lg shadow-blue-800/40"
              animate={{
                scale: [1, 0.8, 1, 0.8, 1],
                borderRadius: ["20%", "50%", "20%", "50%", "20%"], // تغییر شکل به دایره
                x: [0, 36, 36, 0, 0], // جابجایی افقی
                y: [0, 0, 36, 36, 0], // جابجایی عمودی
              }}
              transition={boxTransition}
            />

            {/* مربع ۲: بالا راست */}
            <motion.div
              className="h-7 w-7 rounded-md bg-blue-800 shadow-lg shadow-blue-800/40"
              animate={{
                scale: [1, 0.8, 1, 0.8, 1],
                borderRadius: ["20%", "50%", "20%", "50%", "20%"],
                x: [0, 0, -36, -36, 0],
                y: [0, 36, 36, 0, 0],
              }}
              transition={boxTransition}
            />

            {/* مربع ۳: پایین چپ */}
            <motion.div
              className="h-7 w-7 rounded-md bg-blue-800 shadow-lg shadow-blue-800/40"
              animate={{
                scale: [1, 0.8, 1, 0.8, 1],
                borderRadius: ["20%", "50%", "20%", "50%", "20%"],
                x: [0, 0, 36, 36, 0],
                y: [0, -36, -36, 0, 0],
              }}
              transition={boxTransition}
            />

            {/* مربع ۴: پایین راست */}
            <motion.div
              className="h-7 w-7 rounded-md bg-blue-800 shadow-lg shadow-blue-800/40"
              animate={{
                scale: [1, 0.8, 1, 0.8, 1],
                borderRadius: ["20%", "50%", "20%", "50%", "20%"],
                x: [0, -36, -36, 0, 0],
                y: [0, 0, -36, -36, 0],
              }}
              transition={boxTransition}
            />
          </motion.div>
          
          {/* متن لودینگ مینیمال (اختیاری) */}
          <motion.div 
            className="absolute mt-32 text-sm font-light tracking-[0.3em] text-blue-900 opacity-60"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            LOADING
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ModernLoader;