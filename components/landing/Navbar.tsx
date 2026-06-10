import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="flex flex-row justify-between items-center h-16 w-full fixed top-0 left-0 px-6 z-50 bg-white border-b-2 border-slate-600">
      <div className="flex items-center gap-4">
        <div className="p-3 py-[6.7px] border-b border-[#1b1b1c]">
          <div className="flex items-center gap-3">
            <Image
              src={"/images/logo.png"}
              alt="Logo"
              width={100}
              height={50}
            />
          </div>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <a
          className="text-primary font-bold font-label-sm text-label-sm"
          href="#"
        >
          الرئيسية
        </a>
        <a
          className="text-slate-500 font-label-sm text-label-sm hover:text-primary transition-colors"
          href="#features"
        >
          المميزات
        </a>
        <a
          className="text-slate-500 font-label-sm text-label-sm hover:text-primary transition-colors"
          href="#how-it-works"
        >
          كيف نعمل
        </a>
        <a
          className="text-slate-500 font-label-sm text-label-sm hover:text-primary transition-colors"
          href="#pricing"
        >
          الأسعار
        </a>
        <a
          className="text-slate-500 font-label-sm text-label-sm hover:text-primary transition-colors"
          href="#faq"
        >
          الأسئلة الشائعة
        </a>
      </div>
      <div className="flex items-center gap-4">
        <button className="px-6 py-2 border brutalist-border font-label-sm text-label-sm hover:bg-slate-100 transition-colors">
          تسجيل الدخول
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
