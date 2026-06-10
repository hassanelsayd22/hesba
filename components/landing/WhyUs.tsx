const features = [
  {
    title: "لا ظلال، لا تجميل زائف",
    description:
      "نحن نؤمن أن بياناتك المالية يجب أن تظهر بوضوح معماري. نستخدم الخطوط والحدود الواضحة بدلاً من الظلال لإعطاء الهيكل اللازم للبيانات المعقدة.",
  },
  {
    title: "سرعة استجابة فائقة",
    description:
      "نظامنا مبني ليكون خفيفاً. لا تأثيرات بصرية ثقيلة تبطئ من سرعة تنقلك بين المخزون والتقارير المالية.",
  },
];

const WhyUs = () => {
  return (
    <section className="p-6 md:p-24 bg-[#F4F5F7] border-b-2 border-slate-700">
      <div className="max-w-4xl mx-auto">
        <h2 className="mb-12 text-center text-4xl font-black">
          لماذا نختلف عن الآخرين؟
        </h2>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 text-right">
          {features.map(({ title, description }) => (
            <article key={title} className="space-y-4">
              <h4 className="pb-4 text-2xl font-bold border-b-2 border-slate-700">
                {title}
              </h4>

              <p className="text-slate-600 leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
