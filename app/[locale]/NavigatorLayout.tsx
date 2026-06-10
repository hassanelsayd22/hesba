"use client";

import React, { useEffect, useState } from "react";

import { getUserProfile } from "@/utils/auth.helper";
import { usePathname, useRouter } from "@/i18n/navigation";

const NavigatorLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getUserProfile();

        const isAuthPage = pathname.endsWith("/login");
        const landingPage =
          pathname === "/" || pathname === "/en" || pathname === "/ar";
        if (user && isAuthPage) {
          router.replace("/dashboard");
          return;
        }
        if (!user && !isAuthPage && !landingPage) {
          router.replace("/login");
          return;
        }
      } catch (error) {
        console.log(error);

        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [pathname, router]);

  if (loading) {
    return null;
  }

  return <>{children}</>;
};

export default NavigatorLayout;
