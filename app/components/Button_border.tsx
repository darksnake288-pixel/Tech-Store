export default function Button_border({ text }: { text: string }) {
    return (
        <button className="w-30.25 h-9.25 rounded-[50px] border border-[#0156FF] text-[#0156FF] hover:bg-[#0156FF] hover:text-[#FFFFFF] text-[14px] cursor-pointer active:scale-95 active:duration-100">{text}</button>
    )
}