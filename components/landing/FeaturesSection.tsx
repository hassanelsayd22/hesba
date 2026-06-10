const features = [
  {
    icon: "inventory_2",
    title: "تتبع المخزون",
    description:
      "مراقبة حية لمستويات المخزون عبر مستودعات متعددة مع تنبيهات ذكية عند انخفاض الكميات.",
  },
  {
    icon: "assessment",
    title: "تقارير مالية",
    description:
      "تحليل فوري للأرباح والخسائر مع تقارير ضريبية جاهزة للاعتماد بضغطة زر واحدة.",
  },
  {
    icon: "shopping_cart",
    title: "إدارة الطلبات",
    description:
      "دورة حياة متكاملة للطلبات من المشتريات إلى المبيعات، مع ربط مباشر بنقاط البيع.",
  },
  {
    icon: "account_balance",
    title: "إدارة الأصول",
    description:
      "تسجيل وتتبع الأصول الثابتة للشركة وحساب الإهلاك تلقائياً لضمان دقة الميزانية.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="px-6 py-12 md:px-24 md:py-24 bg-white" id="features">
      <div className="mb-16">
        <h2 className="font-black border-r-8 border-r-primary pr-6">
          نظام واحد، إمكانيات لا محدودة
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-2 border-slate-700">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`
              p-8
              hover:bg-primary
              hover:text-white
              transition-colors
              group
              border-slate-700
              ${index !== features.length - 1 ? "lg:border-l-2 border-l-slate-700" : ""}
              ${index < features.length ? "border-b-2 border-b-slate-700 lg:border-b-0" : ""}
            `}
          >
            <span className="material-symbols-outlined text-4xl mb-4 text-primary group-hover:text-white">
              {feature.icon}
            </span>

            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>

            <p className="text-sm opacity-80">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
