import UIButton from "../ui/UIButton";

const HeroSection = () => {
  return (
    <section className="relative min-h-[819px] flex flex-col justify-center items-center px-3 border-b-2 border-slate-700 overflow-hidden pt-16">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-5">
        {/* Vertical Lines */}
        <div className="grid grid-cols-12 h-full w-full">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={`vertical-${index}`}
              className="border-l-2 border-black h-full"
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center space-y-5">
        <span className="inline-block px-4 py-1 bg-red-100 text-teritary font-label-sm text-label-sm border-2 border-slate-700 uppercase tracking-widest">
          المستقبل في إدارة المخزون
        </span>

        <h1 className="font-display-lg text-display-lg md:text-[64px] leading-tight font-black text-slate-900">
          أدِر تجارتك بذكاء
          <br />
          ودقة متناهية
        </h1>

        <p className="font-normal text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          منصة متكاملة تربط بين إدارة المخزون والمحاسبة في واجهة واحدة. صُممت
          خصيصاً للشركات التي تبحث عن الكفاءة والشفافية في كل معاملة مالية.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <UIButton className="px-10 py-8 text-lg font-bold sm:w-57">
            ابدأ تجربتك المجانية
          </UIButton>
          <UIButton className="bg-white! text-slate-900! px-10 py-8 text-lg font-bold sm:w-57">
            تسجيل الدخول
          </UIButton>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
