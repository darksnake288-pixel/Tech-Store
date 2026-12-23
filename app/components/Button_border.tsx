import type { ButtonHTMLAttributes } from "react";

interface ButtonBorderProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

export default function Button_border({
  text,
  className = "",
  type = "button",
  ...props
}: ButtonBorderProps) {
  return (
    <button
      type={type}
      className={`inline-flex h-[37px] min-w-[121px] cursor-pointer items-center justify-center rounded-[50px] border-2 border-[#0156FF] bg-transparent px-5 text-[14px] font-semibold text-[#0156FF] transition-all duration-150 hover:bg-[#0156FF] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {text}
    </button>
  );
}
