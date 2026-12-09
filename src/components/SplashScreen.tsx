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
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B0D12] transition-opacity duration-700 px-6 text-center ${
        fade ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* توهج ذهبي هادئ ومحدود في الخلفية */}
      <div className="absolute w-72 h-72 rounded-full bg-amber-500/10 blur-[85px] pointer-events-none" />

      {/* المحتوى الرئيسي */}
      <div className="relative flex flex-col items-center justify-center max-w-xs w-full">
        {/* إطار الشعار الدائري الراقي */}
        <div className="relative p-3 rounded-full bg-amber-500/10 border border-amber-400/25 shadow-[0_10px_30px_rgba(0,0,0,0.45)] mb-5">
          <img
            src="/logo.png"
            alt="متجر القيضي"
            className="w-24 h-24 md:w-28 md:h-28 object-contain rounded-full"
          />
        </div>

        {/* اسم المتجر بخط واضح وهادئ */}
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide text-amber-100">
          متجر القيضي
        </h1>

        {/* سطر تعريفي قصير */}
        <p className="text-xs md:text-sm text-amber-200/70 mt-1.5 font-medium">
          عطور، عود، وجمال بأسلوب يليق بك
        </p>

        {/* خط إنجليزي متباعد بهدوء */}
        <span className="text-[10px] uppercase tracking-[0.28em] text-amber-400/60 mt-2">
          AL-QAIDHI STORE
        </span>

        {/* مؤشر تحميل رفيع وهادئ */}
        <div className="w-28 h-[2px] bg-amber-950/80 rounded-full overflow-hidden mt-7">
          <div className="h-full w-2/3 bg-gradient-to-r from-amber-500/50 via-amber-300 to-amber-500/50 rounded-full animate-pulse" />
        </div>

        <span className="text-[11px] text-slate-400 mt-2.5">
          جاري تجهيز المتجر...
        </span>
      </div>
    </div>
  );
};