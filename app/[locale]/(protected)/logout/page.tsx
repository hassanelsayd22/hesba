"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { logoutUser } from "@/utils/auth.helper";

const LogoutPage = () => {
  const router = useRouter();
  const params = useParams();
  const locale = params?.locale ?? "ar";

  useEffect(() => {
    const handleLogout = async () => {
      await logoutUser();
      router.replace(`/${locale}/login`);
    };

    handleLogout();
  }, [locale, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-base text-slate-700">جارٍ تسجيل الخروج...</p>
    </div>
  );
};

export default LogoutPage;
