import { FaHeadset, FaTag, FaUserCircle } from "react-icons/fa";

const highlights = [
  {
    id: "support",
    title: "Product Support",
    description:
      "Up to 3 years on-site warranty available for your peace of mind.",
    icon: FaHeadset,
  },
  {
    id: "account",
    title: "Personal Account",
    description:
      "With big discounts, free delivery and a dedicated support specialist.",
    icon: FaUserCircle,
  },
  {
    id: "savings",
    title: "Amazing Savings",
    description:
      "Up to 70% off new products, you can be sure of the best price.",
    icon: FaTag,
  },
];

export default function ServiceHighlights({
  bgClass = "bg-white",
}: {
  bgClass?: string;
}) {
  return (
    <section className={`w-full ${bgClass} py-12 lg:py-16`}>
      <div className="mx-auto grid w-full max-w-[1410px] grid-cols-1 gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:gap-12 lg:px-8">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="group flex flex-col items-center text-center"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#0156FF] text-white transition-transform duration-200 group-hover:scale-105">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-[18px] font-bold text-black">{item.title}</h3>
              <p className="mt-2.5 max-w-[265px] text-[14px] leading-[22px] text-[#666666]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
