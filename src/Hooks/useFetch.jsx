import { useState, useEffect } from "react";
import axios from "axios";

// اضافه کردن پارامتر options برای دریافت هدرها
export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    async function fetchData() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await axios.get(url, {
          signal: controller.signal,
          ...options, // اعمال هدرها و تنظیمات اضافی
        });
        setData(response.data);
      } catch (err) {
        if (err.name !== "CanceledError") {
          setError(err.response?.data?.message || err.message || "Something went wrong");
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();

    return () => controller.abort();
    // اضافه کردن options به وابستگی‌ها برای آپدیت شدن در صورت تغییر توکن
  }, [url, JSON.stringify(options)]); 

  return { data, isLoading, error };
}