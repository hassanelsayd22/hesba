"use client";
import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import UIButton from "./UIButton";

type OtpDialogProps = {
  email: string;
  open: boolean;
  isLoading: boolean;
  error?: string;
  onVerify: (code: string) => Promise<void>;
};

const digitCount = 6;

const OtpDialog = ({
  email,
  open,
  isLoading,
  error,
  onVerify,
}: OtpDialogProps) => {
  const [digits, setDigits] = useState<string[]>(Array(digitCount).fill(""));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (!open) {
      return;
    }

    requestAnimationFrame(() => {
      inputsRef.current[0]?.focus();
    });
  }, [open]);

  const focusInput = (index: number) => {
    inputsRef.current[index]?.focus();
  };

  const updateDigit = (value: string, index: number) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setDigits((current) => {
      const next = [...current];
      next[index] = digit;
      return next;
    });

    if (digit && index < digitCount - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    const { key } = event;

    if (key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      setDigits((current) => {
        const next = [...current];
        next[index - 1] = "";
        return next;
      });
      focusInput(index - 1);
    }

    if (key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusInput(index - 1);
    }

    if (key === "ArrowRight" && index < digitCount - 1) {
      event.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pastedValue = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pastedValue) {
      return;
    }

    const nextDigits = Array(digitCount).fill("");
    pastedValue
      .slice(0, digitCount)
      .split("")
      .forEach((digit, index) => {
        nextDigits[index] = digit;
      });
    setDigits(nextDigits);

    const nextFocusIndex = Math.min(pastedValue.length, digitCount - 1);
    requestAnimationFrame(() => {
      inputsRef.current[nextFocusIndex]?.focus();
      inputsRef.current[nextFocusIndex]?.select();
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = digits.join("");
    if (code.length !== digitCount) {
      return;
    }
    await onVerify(code);
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-none border-2 border-[#1b1b1c] bg-[#f0efe8] p-6 brutalist-shadow brutalist-border">
        <div className="mb-6 flex flex-col gap-3 rounded-none border-b-2 border-[#1b1b1c] pb-4">
          <span className="inline-block rounded-none border-2 border-[#1b1b1c] bg-[#e8f3ff] px-3 py-2 text-xs font-black uppercase tracking-[0.35em] text-[#1b1b1c]">
            رمز التحقق
          </span>
          <div>
            <h3 className="text-2xl font-black tracking-tight">
              التحقق بخطوتين
            </h3>
            <p className="mt-2 text-sm text-[#2f2f2f]">
              أدخل الرمز المكون من 6 أرقام المرسل إلى
              <span className="font-semibold"> {email} </span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-6 gap-3">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputsRef.current[index] = element;
                }}
                value={digit}
                onChange={(event) => updateDigit(event.target.value, index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                onPaste={handlePaste}
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                aria-label={`رمز التحقق رقم ${index + 1}`}
                className="h-20 w-full rounded-none border-2 border-[#1b1b1c] bg-white px-0 text-center text-3xl font-black tracking-[0.25em] text-[#1b1b1c] outline-none transition-colors focus:border-primary"
              />
            ))}
          </div>

          {error ? (
            <div className="rounded-none border border-[#1b1b1c] bg-[#ffe6e6] p-3 text-sm text-[#8b1a1a]">
              {error}
            </div>
          ) : null}

          <UIButton
            type="submit"
            disabled={isLoading || digits.some((digit) => !digit)}
            className="h-14! w-full text-lg!"
          >
            {isLoading ? "جاري التحقق..." : "تأكيد الرمز"}
          </UIButton>

          <div className="rounded-none border border-[#1b1b1c] bg-[#e6f0ff] px-4 py-3 text-sm text-[#1b1b1c]">
            إذا لم يصلك الرمز، تأكد من بريدك الإلكتروني أو أعد المحاولة مرة
            أخرى.
          </div>
        </form>
      </div>
    </div>
  );
};

export default OtpDialog;
