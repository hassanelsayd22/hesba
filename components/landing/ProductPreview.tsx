import Image from "next/image";
import Link from "next/link";

const dashboardImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD3R-Hk5_eVjBvF1VOoxxik1VrlSajdWYjIIUKR1edGsWkPCnWAWLz5ZePBdQVfVL6RVxBGnI337tZ-2tAPB4zjJJaF2zCEoJgCvZH9cLZ42ma1-aflRDz61MC9hYPYf-NkALHUFK3OjEVAIPw2GE-cQQYZMA2Hgr_SOyPk5dX-HdK-exGkfDNkVb09fgwYzzoS37AsJk3WURdsDP3EfdsUsFdkoNWGrvCgOykCirLb_djLuVX-7dxD3Np8hULX7IokYy33dkP83b0";

const ProductPreview = () => {
  return (
    <section className="overflow-hidden border-b-2 border-slate-700 bg-white">
      <div className="grid min-h-[600px] grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-center p-12 md:p-24 lg:col-span-4">
          <div className="space-y-6">
            <h2 className="font-display-lg text-4xl font-black leading-tight">
              واجهة مصممة
              <br />
              للتركيز المطلق
            </h2>

            <p className="font-body-base leading-relaxed text-slate-600">
              لقد تخلصنا من كل الضوضاء البصرية. واجهتنا تعتمد مبدأ "التبسيط
              البنيوي" لتتمكن من رؤية الأرقام التي تهمك فقط دون أي تشتيت.
            </p>

            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-4 font-bold text-primary"
            >
              <span>استكشف لوحة التحكم</span>

              <span className="material-symbols-outlined transition-transform group-hover:-translate-x-2">
                arrow_back
              </span>
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center border-r-2 border-slate-700 bg-slate-900 p-8 lg:col-span-8">
          <div className="group relative min-h-[500px] md:min-h-[650px] lg:min-h-[750px] w-full overflow-hidden border-2 border-white/20 bg-slate-800">
            <Image
              src={dashboardImage}
              alt="Dashboard Preview"
              fill
              priority
              quality={100}
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover brightness-75 grayscale transition-all duration-700 group-hover:grayscale-0"
            />
            <div className="absolute right-12 top-12 hidden w-48 border-2 border-slate-700 bg-white p-4 md:block">
              <div className="mb-2 text-[10px] font-bold uppercase text-slate-400">
                إجمالي المبيعات
              </div>

              <div className="text-xl font-black text-primary">﷼ 124,500</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPreview;
