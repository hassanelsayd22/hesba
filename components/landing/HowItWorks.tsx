import clsx from "clsx";

const steps = [
  {
    id: "١",
    icon: "person_add",
    title: "إنشاء الحساب",
    description: "سجل بيانات شركتك في أقل من دقيقة واحصل على وصول فوري للمنصة.",
    classNames: "",
  },
  {
    id: "٢",
    icon: "settings_suggest",
    title: "إعداد المخزون",
    description:
      "ارفع بيانات منتجاتك ومستودعاتك بسهولة عبر ملفات Excel أو يدوياً.",
    classNames: "",
  },
  {
    id: "٣",
    icon: "rocket_launch",
    title: "انطلق في الإدارة",
    description:
      "ابدأ في إصدار الفواتير وتتبع الأداء المالي والمخزني في لوحة تحكم واحدة.",
    classNames: "",
  },
];

const StepCard = ({
  id,
  icon,
  title,
  description,
  classNames,
}: (typeof steps)[number]) => (
  <div
    className={clsx(
      "relative border-2 border-slate-700 bg-white py-10 px-16 md:px-10 md:py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
      classNames,
    )}
  >
    <div className="absolute top-0 right-0 md:-top-6 md:-right-6 flex h-12 w-12 items-center justify-center border-2 border-slate-700 bg-primary text-2xl font-black text-white">
      {id}
    </div>

    <span className="material-symbols-outlined mb-6 text-5xl text-primary">
      {icon}
    </span>

    <h3 className="mb-4 text-xl font-bold">{title}</h3>

    <p className="font-body-base text-slate-600">{description}</p>
  </div>
);

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="border-b-2 border-b-slate-700 p-6  md:p-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="font-display-lg text-4xl font-black">
            كيف تبدأ رحلتك؟
          </h2>

          <p className="mt-4 text-slate-600">
            ثلاث خطوات بسيطة تفصلك عن الإدارة الذكية لمشروعك
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <StepCard
              key={step.id}
              {...step}
              classNames={
                index === steps.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
