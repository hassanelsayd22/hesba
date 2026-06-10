const Stats = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-4 border-b-2 border-slate-700">
      <div className="p-12 border-l-2 border-slate-700 flex flex-col items-center justify-center text-center">
        <div className="text-display-lg font-black text-primary">+10,000</div>
        <div className="font-label-sm text-slate-600">مستخدم نشط</div>
      </div>
      <div className="p-12 border-l-2 border-slate-700 flex flex-col items-center justify-center text-center bg-gray-100">
        <div className="text-display-lg font-black text-primary">99.9%</div>
        <div className="font-label-sm text-slate-600">نسبة توفر الخدمة</div>
      </div>
      <div className="p-12 border-l-2 border-slate-700 flex flex-col items-center justify-center text-center">
        <div className="text-display-lg font-black text-primary">24/7</div>
        <div className="font-label-sm text-slate-600">دعم فني متخصص</div>
      </div>
      <div className="p-12 flex flex-col items-center justify-center text-center bg-gray-100">
        <div className="text-display-lg font-black text-primary">50M+</div>
        <div className="font-label-sm text-slate-600">عملية سنوية</div>
      </div>
    </section>
  );
};

export default Stats;
