"use client";
import EmailController from "@/components/controllers/EmailController";
import PasswordController from "@/components/controllers/PasswordController";
import SubHeading from "@/components/typography/SubHeading";
import Title from "@/components/typography/Title";
import UIButton from "@/components/ui/UIButton";
import OtpDialog from "@/components/ui/OtpDialog";
import { borderClass } from "@/constants/utilityClasses";
import { loginSchema } from "@/schemas/auth/loginSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { type Resolver, useForm } from "react-hook-form";
import api from "@/lib/network";
import { getUserProfile } from "@/utils/auth.helper";
import { useRouter } from "@/i18n/navigation";

const Login = () => {
  const router = useRouter();

  const { control, handleSubmit } = useForm<{ email: string; password: string }>({
    resolver: yupResolver(loginSchema) as Resolver<{ email: string; password: string }>,
    defaultValues: { email: "", password: "" },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [otpSubmitting, setOtpSubmitting] = useState(false);
  const [otpError, setOtpError] = useState("");

  const onSubmit = async (values: { email: string; password: string }) => {
    setIsSubmitting(true);

    try {
      await api.post("/auth/login", values);
      setLoginEmail(values.email);
      setShowOtp(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (code: string) => {
    setOtpSubmitting(true);
    setOtpError("");

    try {
      await api.post("/auth/verify-code", { email: loginEmail, code });
      await getUserProfile();
      router.replace("/dashboard");
    } catch (error) {
      console.error(error);
      setOtpError("رمز التحقق غير صحيح أو انتهت صلاحيته. حاول مجدداً.");
    } finally {
      setOtpSubmitting(false);
    }
  };

  return (
    <div className="flex items-center p-4  min-h-screen justify-center">
      <div className="w-110 flex flex-col items-center gap-4">
        <Image src={"/images/logo.png"} alt="Logo" width={150} height={75} />
        <SubHeading className="-mt-2">
          نظام إدارة المخزون والمحاسبة الذكي
        </SubHeading>
        <div className={clsx("bg-white p-8 gap-6 w-full", borderClass)}>
          <Title>تسجيل الدخول</Title>
          <SubHeading className="text-sm! mt-2 font-normal!">
            بوابة دخول آمنة وسريعة
          </SubHeading>
          <hr className="border-slate-300 my-5" />
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            <EmailController control={control} />
            <PasswordController control={control} />

            <UIButton
              type="submit"
              disabled={isSubmitting}
              className="h-14! shadow-none!"
              iconSize={20}
              iconName="login"
              iconPosition="end"
            >
              {isSubmitting ? "جاري الدخول..." : "تسجيل الدخول"}
            </UIButton>
          </form>
        </div>

        <SubHeading className="text-sm mt-4">
          ليس لديك حساب ؟{" "}
          <span className="text-primary font-medium cursor-pointer">
            طلب تجريبي للنظام
          </span>
        </SubHeading>
      </div>

      <OtpDialog
        key={showOtp ? "open" : "closed"}
        open={showOtp}
        email={loginEmail}
        isLoading={otpSubmitting}
        error={otpError}
        onVerify={handleVerifyOtp}
      />
    </div>
  );
};

export default Login;
