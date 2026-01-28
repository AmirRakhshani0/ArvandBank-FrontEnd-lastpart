import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useFetch } from '../../Hooks/useFetch';

export default function CardInput() {
  const location = useLocation();
  const token = localStorage.getItem('user_token');
  const API_URL = 'http://127.0.0.1:8000/v1/cards';

  // --- تنظیمات درخواست برای دریافت کارت‌ها ---
  const requestOptions = useMemo(() => ({
    headers: { 
      Authorization: `Bearer ${token}`, 
      Accept: 'application/json'
    }
  }), [token]);

  const { data: fetchedCards } = useFetch(token ? API_URL : null, requestOptions);

  // --- استیت‌های محلی ---
  const [showCardList, setShowCardList] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [activeField, setActiveField] = useState('cvv2'); // cvv2 | expMonth | expYear

  const [cardData, setCardData] = useState({
    parts: ['', '', '', ''],
    cvv2: '',
    expMonth: '',
    expYear: ''
  });

  // اگر از صفحه قبل کارتی پاس داده شده باشد (selectedCard)
  useEffect(() => {
    if (location.state?.selectedCard) {
      fillCardInfo(location.state.selectedCard);
    }
  }, [location.state]);

  // تابع پر کردن فیلدها بر اساس کارت انتخابی
  const fillCardInfo = (card) => {
    const cleanNumber = card.number.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/-/g, '');
    const parts = [
      cleanNumber.substring(12, 16),
      cleanNumber.substring(8, 12),
      cleanNumber.substring(4, 8),
      cleanNumber.substring(0, 4)
    ];
    
    const expiry = card.expiry.split('/');
    setCardData({
      parts: parts,
      cvv2: card.cvv2 || '',
      expMonth: expiry[0] || '',
      expYear: expiry[1] || ''
    });
    setShowCardList(false);
  };

  const handleNumpadClick = (num) => {
    setCardData(prev => {
      const currentVal = prev[activeField];
      if (num === 'delete') {
        return { ...prev, [activeField]: currentVal.slice(0, -1) };
      }
      // محدودیت تعداد ارقام (CVV2 حداکثر 4، تاریخ حداکثر 2)
      const limit = activeField === 'cvv2' ? 4 : 2;
      if (currentVal.length < limit) {
        return { ...prev, [activeField]: currentVal + num };
      }
      return prev;
    });
  };

  return (
    <div dir="rtl" className="w-full relative">
      {/* هدر انتخاب مبدا */}
      <div className="w-full px-6 pt-8 flex justify-between items-center mb-4">
        <h1 className="font-bold text-gray-800 dark:text-white text-lg">مبدا</h1>
        <div className="flex bg-gray-100 dark:bg-gray-800 p-1.5 rounded-2xl border dark:border-white/10">
          <button className="flex items-center gap-2 px-6 py-2 bg-white dark:bg-blue-600 shadow-sm rounded-xl text-blue-700 dark:text-white font-bold transition-all">
            کارت <i className="bi bi-bank"></i>
          </button>
          <button className="flex items-center gap-2 px-6 py-2 text-gray-400 hover:text-blue-600 dark:hover:text-white transition-all text-sm">
            سپرده <i className="bi bi-person-vcard"></i>
          </button>
        </div>
      </div>

      {/* بخش شماره کارت */}
      <div className="w-full px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-50 dark:border-white/5">
        <h1 className="text-sm font-bold text-gray-700 dark:text-gray-300">شماره کارت</h1>
        <div className="flex items-center gap-3 relative">
          {/* دکمه باز کردن لیست کارت‌ها */}
          <button 
            onClick={() => setShowCardList(!showCardList)}
            className="flex justify-center items-center border-2 border-gray-200 dark:border-white rounded-xl w-12 h-12 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
          >
            <i className={`bi bi-chevron-down text-blue-600 dark:text-white transition-transform ${showCardList ? 'rotate-180' : ''}`}></i>
          </button>
          
          {/* لیست دراپ‌دان کارت‌ها (دریافت شده از API) */}
          {showCardList && (
            <div className="absolute top-14 right-0 w-72 bg-white dark:bg-gray-800 border-2 border-blue-500 dark:border-white shadow-2xl rounded-2xl z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-3 text-[10px] text-gray-400 bg-gray-50 dark:bg-gray-900 border-b dark:border-white/10">کارت‌های ثبت شده شما</div>
              <div className="max-h-60 overflow-y-auto">
                {fetchedCards && fetchedCards.length > 0 ? (
                  fetchedCards.map(card => (
                    <div 
                      key={card.id} 
                      onClick={() => fillCardInfo(card)}
                      className="p-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer border-b last:border-none border-gray-100 dark:border-white/10 flex justify-between items-center"
                    >
                      <div className="text-right">
                        <p className="text-xs font-bold dark:text-white">{card.bank}</p>
                        <p className="text-[10px] text-gray-400 font-mono mt-1" dir="ltr">{card.number}</p>
                      </div>
                      <div className="w-3 h-3 rounded-full" style={{backgroundColor: card.color}}></div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-gray-500">کارتی یافت نشد.</div>
                )}
              </div>
            </div>
          )}

          {/* فیلدهای شماره کارت (قابل ویرایش دستی) */}
          <div className="flex flex-row-reverse items-center gap-1.5" dir="ltr">
            {cardData.parts.map((part, i) => (
              <input 
                key={i}
                type="text" 
                value={part}
                maxLength="4"
                onChange={(e) => {
                  const newParts = [...cardData.parts];
                  newParts[i] = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setCardData({...cardData, parts: newParts});
                }}
                className="w-14 h-12 text-center border-2 border-blue-100 dark:border-white bg-blue-50/20 dark:bg-gray-800 rounded-xl outline-none font-bold text-blue-900 dark:text-white focus:border-blue-500 transition-all text-lg" 
              />
            ))}
          </div>
        </div>
      </div>

      {/* بخش CVV2 و تاریخ انقضا در یک ردیف برای تعادل بهتر */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* CVV2 */}
        <div className="px-6 py-6 flex justify-between items-center border-l border-gray-50 dark:border-white/5">
          <h1 className="text-sm font-bold text-gray-700 dark:text-gray-300">کد CVV2</h1>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={cardData.cvv2}
              onFocus={() => {setActiveField('cvv2'); setShowKeyboard(true);}}
              onChange={(e) => setCardData({...cardData, cvv2: e.target.value.slice(0, 4)})}
              className="w-24 h-12 border-2 border-gray-200 dark:border-white dark:bg-gray-800 rounded-xl px-3 text-center outline-none font-bold dark:text-white focus:border-blue-500"
              placeholder="****"
            />
            <button 
              onClick={() => {setShowKeyboard(!showKeyboard); setActiveField('cvv2');}}
              className={`text-2xl ${showKeyboard && activeField === 'cvv2' ? 'text-blue-600' : 'text-gray-400'} hover:scale-110 transition-all`}
            >
              <i className="bi bi-keyboard"></i>
            </button>
          </div>
        </div>

        {/* تاریخ انقضا */}
        <div className="px-6 py-6 flex justify-between items-center">
          <h1 className="text-sm font-bold text-gray-700 dark:text-gray-300">تاریخ انقضا</h1>
          <div className="flex items-center gap-2" dir="ltr">
            <input 
              type="text" 
              value={cardData.expMonth}
              onFocus={() => {setActiveField('expMonth'); setShowKeyboard(true);}}
              onChange={(e) => setCardData({...cardData, expMonth: e.target.value.slice(0, 2)})}
              className="w-14 h-12 text-center border-2 border-gray-200 dark:border-white dark:bg-gray-800 rounded-xl outline-none font-bold dark:text-white focus:border-blue-500" 
              placeholder="ماه" 
            />
            <span className="text-gray-300">/</span>
            <input 
              type="text" 
              value={cardData.expYear}
              onFocus={() => {setActiveField('expYear'); setShowKeyboard(true);}}
              onChange={(e) => setCardData({...cardData, expYear: e.target.value.slice(0, 2)})}
              className="w-14 h-12 text-center border-2 border-gray-200 dark:border-white dark:bg-gray-800 rounded-xl outline-none font-bold dark:text-white focus:border-blue-500" 
              placeholder="سال" 
            />
          </div>
        </div>
      </div>

      {/* کیبورد مجازی عددی شناور */}
      {showKeyboard && (
        <div className="absolute left-6 bottom-2 bg-white dark:bg-gray-800 border-2 border-blue-500 dark:border-white rounded-2xl shadow-2xl p-4 z-[100] grid grid-cols-3 gap-2 animate-in slide-in-from-bottom-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => (
            <button key={n} onClick={() => handleNumpadClick(n.toString())} className="w-12 h-12 flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-blue-600 hover:text-white transition-all font-bold dark:text-white text-lg">{n}</button>
          ))}
          <button onClick={() => handleNumpadClick('delete')} className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
            <i className="bi bi-backspace-fill"></i>
          </button>
          <button onClick={() => setShowKeyboard(false)} className="bg-green-500 text-white rounded-xl flex items-center justify-center hover:bg-green-600">
            <i className="bi bi-check-lg text-xl"></i>
          </button>
        </div>
      )}
    </div>
  );
}