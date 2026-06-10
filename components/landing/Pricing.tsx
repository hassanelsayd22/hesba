import clsx from "clsx";

const pricingPlans = [
  {
    title: "الأساسية",
    description: "للشركات الناشئة والمتواجدة",
    price: "299",
    period: "/شهرياً",
    features: ["مستودع واحد", "حتى 500 منتج", "تقارير أساسية"],
  },
  {
    title: "المحترفة",
    description: "للشركات المتوسطة والنمو المتسارع",
    price: "599",
    period: "/شهرياً",
    featured: true,
    features: [
      "مستودعات غير محدودة",
      "منتجات غير محدودة",
      "تقارير مالية متقدمة",
    ],
  },
  {
    title: "الشركات",
    description: "للمجموعات الكبيرة والحلول المخصصة",
    price: "999+",
    period: "/شهرياً",
    features: [
      "كل مميزات الخطة المحترفة",
      "تخصيص كامل للبرمجة (API)",
      "مدير حساب مخصص",
    ],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="p-6 md:p-24 border-b-2 border-b-slate-700">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="font-display-lg text-4xl font-black">
            خطط أسعار شفافة
          </h2>
          <p className="mt-4 text-on-surface-variant">
            اختر الخطة التي تناسب حجم أعمالك الحالية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 bg-white border-2 border-slate-700 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.title}
              className={clsx(
                "relative flex flex-col p-10",
                index !== pricingPlans.length - 1 &&
                  "border-b-2 border-b-slate-700 md:border-b-0 border-l-2 border-l-slate-700",
                plan.featured && "bg-primary text-white overflow-hidden",
              )}
            >
              {plan.featured && (
                <div className="absolute top-4 left-4 rotate-[-5deg] bg-teritary px-3 py-1 text-[10px] font-black uppercase text-white border-2 border-slate-700">
                  الأكثر طلباً
                </div>
              )}

              <div className="mb-8">
                <h3 className="mb-2 text-2xl font-black">{plan.title}</h3>
                <p
                  className={clsx(
                    "text-sm",
                    plan.featured ? "opacity-80" : "text-on-surface-variant",
                  )}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-black">{plan.price}</span>
                <span className="text-xl font-bold">ر.س</span>
                <span
                  className={clsx(
                    "text-sm",
                    plan.featured ? "opacity-60" : "text-slate-400",
                  )}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="grow mb-10 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span
                      className={clsx(
                        "material-symbols-outlined font-bold",
                        plan.featured ? "text-secondary" : "text-green-600",
                      )}
                    >
                      check
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={clsx(
                  "w-full py-4 font-bold transition-colors",
                  plan.featured
                    ? "bg-white text-primary border-2 border-slate-700 hover:bg-slate-100"
                    : "border-2 border-slate-700 hover:bg-slate-50",
                )}
              >
                تواصل معنا
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
