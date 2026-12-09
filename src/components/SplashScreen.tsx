import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
    }, 1200);

    const finishTimer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 1700);

    return () => {
      clearTimeout(timer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F7F3EB] transition-opacity duration-700 px-6 text-center ${
        fade ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* المحتوى الرئيسي الهادئ */}
      <div className="flex flex-col items-center justify-center max-w-xs w-full">
        {/* بطاقة الشعار الناعمة */}
        <div className="p-4 rounded-3xl bg-white/90 border border-amber-900/10 shadow-[0_8px_24px_rgba(120,90,40,0.08)] mb-5">
          <img
            src="/logo.png"
            alt="متجر القيضي"
            className="w-24 h-24 md:w-28 md:h-28 object-contain rounded-2xl"
          />
        </div>

        {/* اسم المتجر */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-stone-800 tracking-wide">
          متجر القيضي
        </h1>

        {/* عبارة تعريفية قصيرة وهادئة */}
        <p className="text-xs md:text-sm text-stone-600 mt-1.5 font-medium">
          عطور، عود، وجمال بأسلوب يليق بك
        </p>

        {/* سطر إنجليزي متباعد بهدوء */}
        <span className="text-[10px] uppercase tracking-[0.26em] text-amber-800/70 mt-2">
          AL-QAIDHI STORE
        </span>

        {/* مؤشر تحميل رفيع جداً وهادئ */}
        <div className="w-24 h-[2px] bg-amber-900/15 rounded-full overflow-hidden mt-7">
          <div className="h-full w-2/3 bg-amber-700/60 rounded-full animate-pulse" />
        </div>

        <span className="text-[11px] text-stone-500 mt-2.5">
          جاري تجهيز المتجر...
        </span>
      </div>
    </div>
  );
};