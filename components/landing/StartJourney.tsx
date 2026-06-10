import React from "react";

const StartJourney = () => {
  return (
    <section className="bg-primary text-white p-6 md:p-24 text-center">
      <div className="max-w-2xl mx-auto space-y-8">
        <h2 className="text-5xl font-black leading-tight">
          ابدأ رحلتك نحو الإدارة الذكية اليوم
        </h2>
        <p className="font-normal text-xl opacity-90">
          انضم إلى مئات الشركات التي غيرت مفهوم الإدارة لديها مع إنفينتو كورد.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="px-12 py-5 bg-white text-primary border-4 border-slate-700 text-2xl font-black hover:bg-slate-100 transition-transform active:scale-95 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            ابدأ تجربة مجانية
          </button>
          <button className="px-12 py-5 bg-transparent text-white border-4 border-slate-700 text-2xl font-black hover:bg-white/10 transition-transform active:scale-95">
            تحدث مع المبيعات
          </button>
        </div>
      </div>
    </section>
  );
};

export default StartJourney;
