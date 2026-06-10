import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-white border-t-2 border-slate-700 p-6 md:px-24 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1 space-y-6">
          <div className="flex items-center gap-3">
            <Image
              src={"/images/logo.png"}
              alt="Logo"
              width={100}
              height={50}
            />
          </div>
          <p className="font-body-base text-sm text-slate-600 leading-relaxed">
            نظام متكامل لإدارة المخزون والمحاسبة، مصمم لرفع كفاءة الأعمال في
            المنطقة العربية.
          </p>
          <div className="flex gap-4">
            <a
              className="p-2 border-2 border-slate-700 hover:bg-slate-100 transition-colors"
              href="#"
            >
              <span
                className="material-symbols-outlined"
                data-icon="alternate_email"
              >
                alternate_email
              </span>
            </a>
            <a
              className="p-2 border-2 border-slate-700 hover:bg-slate-100 transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined" data-icon="language">
                language
              </span>
            </a>
          </div>
        </div>
        <div>
          <h5 className="text-lg font-bold mb-6">المنتج</h5>
          <ul className="space-y-4 font-label-sm text-slate-600">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                المميزات
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                الأسعار
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                التحديثات
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-lg font-bold mb-6">الشركة</h5>
          <ul className="space-y-4 font-label-sm text-slate-600">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                عن إنفينتو كورد
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                الوظائف
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                تواصل معنا
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-lg font-bold mb-6">الدعم</h5>
          <ul className="space-y-4 font-label-sm text-slate-600">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                مركز المساعدة
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                التوثيق
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                سياسة الخصوصية
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t-2 border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4 text-sm  text-slate-400">
        <div>© 2024 حسبة . جميع الحقوق محفوظة.</div>
        <div className="flex items-center gap-2">
          <span>صنع بكل فخر للشركات الطموحة</span>
          <span
            className="material-symbols-outlined text-primary text-base"
            data-icon="favorite"
            data-weight="fill"
          >
            favorite
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
