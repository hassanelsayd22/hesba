const faqs = [
  {
    question: "هل النظام متوافق مع قوانين هيئة الزكاة والدخل؟",
    answer:
      "نعم، إنفينتو كورد متوافق تماماً مع متطلبات المرحلة الأولى والثانية من الفاتورة الإلكترونية (فاتورة) في المملكة العربية السعودية، ويقوم بتوليد رموز QR اللازمة تلقائياً.",
  },
  {
    question: "ما مدى أمان بياناتي المالية؟",
    answer:
      "نستخدم تشفير SSL من درجة البنوك لجميع البيانات المتداولة، مع نسخ احتياطي يومي مشفر وتوزيع البيانات عبر عدة خوادم لضمان عدم الضياع أو الاختراق.",
  },
  {
    question: "هل يمكنني تجربة النظام قبل الاشتراك؟",
    answer:
      "بكل تأكيد، نوفر فترة تجريبية مجانية لمدة 14 يوماً بكافة المميزات لتمكينك من تقييم النظام ومدى ملاءمته لاحتياجات عملك قبل اتخاذ قرار الشراء.",
  },
];

const FAQ = () => {
  return (
    <section className="p-6 md:p-24 bg-white border-b" id="faq">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="font-display-lg text-4xl font-black border-r-8 border-primary pr-6">
            الأسئلة الشائعة
          </h2>
        </div>

        <div className="space-y-6">
          {faqs.map(({ question, answer }, index) => (
            <details
              key={question}
              className={`group border-2 border-slate-700 p-6 transition-all ${
                index % 2 === 0 ? "bg-gray-100" : ""
              }`}
            >
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h4 className="text-xl font-bold">{question}</h4>

                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>

              <div className="mt-6 pt-6 border-t-2 border-t-slate-700 text-slate-600 leading-relaxed">
                {answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
