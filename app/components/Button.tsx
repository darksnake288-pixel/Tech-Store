import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

export default function Button({
  text,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex h-[50px] min-w-[151px] cursor-pointer items-center justify-center rounded-[50px] bg-[#0156FF] px-6 text-[14px] font-semibold text-white transition-all duration-150 hover:bg-[#0043CC] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {text}
    </button>
  );
}
