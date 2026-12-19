export default function Button({ text }: { text: string }) {
    return (
        <button className="w-37.75 h-12.5 rounded-[50px] bg-[#0156FF] text-white font-semibold text-[14px] cursor-pointer hover:bg-[#132eff] active:scale-95 active:duration-100">{text}</button>
    )
}