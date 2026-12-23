export type CategorySlug =
  | "laptops"
  | "desktop-pcs"
  | "network-devices"
  | "printers-scanners"
  | "pc-parts"
  | "all-other-products"
  | "repairs";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  slug: string;
  sku: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery: string[];
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  category: CategorySlug;
  showcaseGroup?: "new" | "custom-builds" | "msi-laptops" | "desktops" | "monitors";
  series?: string;
  brand: string;
  badge?: "NEW" | "SALE" | "EX DISPLAY" | "HOT";
  colorOptions?: { name: string; hex: string }[];
  specs: ProductSpec[];
  features: string[];
}

export interface CategoryMeta {
  slug: CategorySlug;
  title: string;
  navLabel: string;
  description: string;
  bannerSubtitle: string;
  accent: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
}

export interface SocialPost {
  id: number;
  image: string;
  caption: string;
  date: string;
  href: string;
}

export interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "laptops",
    title: "MSI & Gaming Laptops",
    navLabel: "Laptops",
    description:
      "Ultra-thin creator notebooks, high-refresh gaming laptops, and everyday productivity machines tuned for speed and reliability.",
    bannerSubtitle: "High-refresh displays & next-gen mobile GPUs",
    accent: "#0156FF",
  },
  {
    slug: "desktop-pcs",
    title: "Desktop PCs & Custom Builds",
    navLabel: "Desktop PCs",
    description:
      "Pre-built gaming rigs, compact workstations, and custom-tuned desktop towers engineered for quiet thermals and maximum frame rates.",
    bannerSubtitle: "Bench-tested custom rigs built by technicians",
    accent: "#1B1948",
  },
  {
    slug: "network-devices",
    title: "Network Devices",
    navLabel: "Network Devices",
    description:
      "Wi-Fi 6E routers, mesh systems, managed switches, and enterprise-grade adapters for lag-free gaming and reliable office connectivity.",
    bannerSubtitle: "Low-latency routing for home & studio",
    accent: "#00AEB8",
  },
  {
    slug: "printers-scanners",
    title: "Printers & Scanners",
    navLabel: "Printers & Scanners",
    description:
      "Fast monochrome lasers, wireless color all-in-ones, and high-resolution document scanners ready for busy workspaces.",
    bannerSubtitle: "Crisp output with low cost per page",
    accent: "#272560",
  },
  {
    slug: "pc-parts",
    title: "PC Parts & Components",
    navLabel: "PC Parts",
    description:
      "Graphics cards, processors, NVMe SSDs, DDR5 memory kits, motherboards, and modular power supplies from trusted hardware brands.",
    bannerSubtitle: "Upgrade every bottleneck in your rig",
    accent: "#0156FF",
  },
  {
    slug: "all-other-products",
    title: "Monitors & Accessories",
    navLabel: "All Other Products",
    description:
      "Curved gaming monitors, mechanical keyboards, lightweight wireless mice, headsets, webcams, and ergonomic desk essentials.",
    bannerSubtitle: "Complete your battlestation setup",
    accent: "#111827",
  },
  {
    slug: "repairs",
    title: "Repairs & Services",
    navLabel: "Repairs",
    description:
      "Diagnostic checkups, thermal repasting, screen replacements, OS migrations, and same-day hardware upgrades handled in our showroom.",
    bannerSubtitle: "Certified technicians & transparent pricing",
    accent: "#C94D3F",
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<CategorySlug, CategoryMeta>
);

export const BRANDS = [
  { name: "ROCCAT", slug: "roccat", style: "tracking-[0.22em] font-extrabold text-[15px]" },
  { name: "msi", slug: "msi", style: "italic font-black tracking-tight text-[24px]" },
  { name: "RAZER", slug: "razer", style: "tracking-[0.28em] font-semibold text-[14px]" },
  { name: "Thermaltake", slug: "thermaltake", style: "font-bold tracking-tight text-[15px]" },
  { name: "ADATA", slug: "adata", style: "font-extrabold tracking-[0.12em] text-[16px]" },
  { name: "hp", slug: "hp", style: "italic font-black text-[22px] tracking-tight" },
  { name: "GIGABYTE", slug: "gigabyte", style: "font-extrabold tracking-[0.16em] text-[14px]" },
];

const IMG_AIO = "/Images/image29.png";
const IMG_WHITE_PC = "/Images/image29(1).png";
const IMG_BLACK_PC = "/Images/image29(2).png";
const IMG_LAPTOP = "/Images/image29(3).png";
const IMG_TOWER = "/Images/image29(4).png";

export const PRODUCTS: Product[] = [
  // --- New Products (matches existing 5-card homepage row) ---
  {
    id: 1,
    slug: "msi-pro-16-flex-036au-all-in-one",
    sku: "MSI-PRO16-036AU",
    name: "EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-One PC",
    shortDescription: "Convertible 15.6-inch multitouch All-in-One designed for retail, office, and flexible home desks.",
    description:
      "The MSI Pro 16 Flex combines compact silent cooling with a versatile 15.6-inch 10-point multitouch display that rotates into desktop, hanging, or standing modes. Professionally inspected ex-display unit with full 12-month store warranty.",
    price: 499.0,
    oldPrice: 649.0,
    image: IMG_AIO,
    gallery: [IMG_AIO, IMG_BLACK_PC, IMG_LAPTOP],
    inStock: true,
    rating: 4,
    reviewsCount: 4,
    category: "desktop-pcs",
    showcaseGroup: "new",
    brand: "MSI",
    badge: "EX DISPLAY",
    colorOptions: [
      { name: "Obsidian Black", hex: "#1C1C1E" },
      { name: "Slate Gray", hex: "#5A5F6B" },
    ],
    specs: [
      { label: "Display", value: '15.6" HD (1366 x 768) 10-Point Multitouch' },
      { label: "Processor", value: "Intel Celeron Quad-Core N3160" },
      { label: "Memory", value: "4GB DDR3L (Upgradeable to 8GB)" },
      { label: "Storage", value: "128GB M.2 SSD" },
      { label: "Operating System", value: "Windows 10 Home" },
      { label: "Warranty", value: "12 Months Store Warranty" },
    ],
    features: [
      "Fanless thermal architecture for near-silent operation",
      "Flip stand converts seamlessly from desk to wall mount",
      "Dual USB 3.1 ports and integrated card reader",
      "Includes wireless keyboard & optical mouse kit",
    ],
  },
  {
    id: 2,
    slug: "msi-trident-3-arctic-gaming-desktop",
    sku: "MSI-TR3-ARC-10",
    name: "MSI Trident 3 Arctic Mini-ITX Gaming Desktop - Intel i5 / GTX 1660 Super",
    shortDescription: "Console-sized white gaming PC delivering desktop-grade graphics and whisper-quiet airflow.",
    description:
      "Finished in signature Arctic White, the Trident 3 packs desktop gaming performance inside a slim 4.7-liter chassis. Perfect for living rooms, minimalist desks, and LAN setups without sacrificing frame rates.",
    price: 899.0,
    oldPrice: 1099.0,
    image: IMG_WHITE_PC,
    gallery: [IMG_WHITE_PC, IMG_BLACK_PC, IMG_AIO],
    inStock: false,
    rating: 4,
    reviewsCount: 4,
    category: "desktop-pcs",
    showcaseGroup: "new",
    series: "MSI Trident Series",
    brand: "MSI",
    badge: "NEW",
    colorOptions: [
      { name: "Arctic White", hex: "#E5E7EB" },
      { name: "Stealth Black", hex: "#111827" },
    ],
    specs: [
      { label: "Processor", value: "Intel Core i5-10400F (6 Cores, 4.3GHz)" },
      { label: "Graphics", value: "NVIDIA GeForce GTX 1660 Super 6GB" },
      { label: "Memory", value: "16GB DDR4 2933MHz" },
      { label: "Storage", value: "512GB NVMe PCIe SSD" },
      { label: "Networking", value: "Wi-Fi 6 + Gigabit Ethernet" },
    ],
    features: [
      "Compact 4.72L chassis stands vertically or lies flat",
      "Silent Storm Cooling 2 separates CPU and GPU chambers",
      "Front-panel USB Type-C for VR and fast peripherals",
    ],
  },
  {
    id: 3,
    slug: "msi-mpg-trident-as-rgb-desktop",
    sku: "MSI-MPG-TR-AS",
    name: "MSI MPG Trident AS 10th Gen Gaming PC - i7 / RTX 2060 Super / 16GB",
    shortDescription: "Tempered glass side panel gaming tower tuned for smooth 1440p play and crisp RGB lighting.",
    description:
      "Engineered for competitive gamers who want compact dimensions and easy upgradability. Features a swing-door tempered glass side panel, Mystic Light RGB trim, and isolated dual-chamber cooling.",
    price: 1299.0,
    oldPrice: 1499.0,
    image: IMG_BLACK_PC,
    gallery: [IMG_BLACK_PC, IMG_WHITE_PC, IMG_TOWER],
    inStock: true,
    rating: 5,
    reviewsCount: 18,
    category: "desktop-pcs",
    showcaseGroup: "new",
    series: "MSI Infinite Series",
    brand: "MSI",
    badge: "HOT",
    colorOptions: [{ name: "Carbon Black", hex: "#18181B" }],
    specs: [
      { label: "Processor", value: "Intel Core i7-10700F (8 Cores, 4.8GHz)" },
      { label: "Graphics", value: "NVIDIA GeForce RTX 2060 Super 8GB" },
      { label: "Memory", value: "16GB DDR4 (2 x 8GB)" },
      { label: "Storage", value: "1TB NVMe SSD" },
      { label: "Power Supply", value: "450W 80+ Bronze SFX" },
    ],
    features: [
      "Swappable tempered glass and ventilated metal side panels",
      "Silent Storm Cooling 3 optimizes acoustic levels",
      "Upgrade-friendly standard ATX-style component layout",
    ],
  },
  {
    id: 4,
    slug: "msi-gs66-stealth-15-gaming-laptop",
    sku: "MSI-GS66-10SE",
    name: "MSI GS66 Stealth 15.6\" 240Hz Gaming Laptop - i7 / RTX 2060 / 16GB / 1TB",
    shortDescription: "Core Black anodized aluminum chassis with 240Hz IPS display and 99.9Wh travel-ready battery.",
    description:
      "Designed for creators by day and competitive players by night, the GS66 Stealth blends restrained matte-black styling with Cooler Boost Trinity+ thermals and a per-key RGB SteelSeries keyboard.",
    price: 1699.0,
    oldPrice: 1899.0,
    image: IMG_LAPTOP,
    gallery: [IMG_LAPTOP, IMG_AIO, IMG_BLACK_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 24,
    category: "laptops",
    showcaseGroup: "new",
    series: "MSI GS Series",
    brand: "MSI",
    badge: "SALE",
    colorOptions: [{ name: "Core Black", hex: "#171717" }],
    specs: [
      { label: "Display", value: '15.6" FHD (1920 x 1080) 240Hz IPS-Level' },
      { label: "Processor", value: "Intel Core i7-10750H (6 Cores, 5.0GHz)" },
      { label: "Graphics", value: "NVIDIA GeForce RTX 2060 6GB GDDR6" },
      { label: "Memory", value: "16GB DDR4 2666MHz" },
      { label: "Storage", value: "1TB NVMe PCIe Gen3 SSD" },
      { label: "Battery", value: "99.9Wh (Max FAA carry-on limit)" },
    ],
    features: [
      "Triple-fan Cooler Boost Trinity+ with 0.1mm blades",
      "Per-key RGB keyboard engineered by SteelSeries",
      "Thunderbolt 3 with PD charging & multi-display output",
    ],
  },
  {
    id: 5,
    slug: "msi-meg-trident-x-10th-gaming-pc",
    sku: "MSI-MEG-TRX-10",
    name: "MSI MEG Trident X Gaming Desktop - i9 / RTX 2080 Ti / 32GB / 2TB SSD",
    shortDescription: "Flagship small-form-factor powerhouse built with full-size desktop GPU performance.",
    description:
      "The MEG Trident X challenges the limits of compact PCs. Outfitted with a 10th Gen Core i9 processor and RTX graphics inside a sculpted 10-liter frame, it dominates 4K gaming and heavy video workloads.",
    price: 2299.0,
    oldPrice: 2599.0,
    image: IMG_TOWER,
    gallery: [IMG_TOWER, IMG_BLACK_PC, IMG_WHITE_PC],
    inStock: true,
    rating: 4,
    reviewsCount: 11,
    category: "desktop-pcs",
    showcaseGroup: "new",
    series: "MSI Codex Series",
    brand: "MSI",
    badge: "NEW",
    colorOptions: [{ name: "Phantom Black", hex: "#0F172A" }],
    specs: [
      { label: "Processor", value: "Intel Core i9-10900K (10 Cores, 5.3GHz)" },
      { label: "Graphics", value: "NVIDIA GeForce RTX 2080 Ti 11GB" },
      { label: "Memory", value: "32GB DDR4 2933MHz" },
      { label: "Storage", value: "2TB NVMe SSD + 2TB HDD" },
      { label: "Power Supply", value: "650W 80+ Gold Modular" },
    ],
    features: [
      "Silent Storm Cooling 3 keeps flagship clocks sustained",
      "Easy-access tempered glass door for rapid upgrades",
      "Thunderbolt 3 & 2.5Gbps LAN for studio transfers",
    ],
  },

  // --- Custom Builds ---
  {
    id: 6,
    slug: "charlie-custom-creator-build-rtx",
    sku: "CUST-CHARLIE-01",
    name: "CUSTOM BUILD : Charlie Creator Workstation - Ryzen 7 / 32GB / RTX 4060",
    shortDescription: "Hand-assembled workstation optimized for Adobe Creative Cloud, Blender, and quiet multitasking.",
    description:
      "Built in-house with custom-sleeved cables, precision fan curves, and a 24-hour stability burn-in. Ready out of the box with zero bloatware.",
    price: 1499.0,
    oldPrice: 1699.0,
    image: IMG_BLACK_PC,
    gallery: [IMG_BLACK_PC, IMG_TOWER],
    inStock: true,
    rating: 5,
    reviewsCount: 15,
    category: "desktop-pcs",
    showcaseGroup: "custom-builds",
    brand: "Thermaltake",
    badge: "HOT",
    specs: [
      { label: "CPU", value: "AMD Ryzen 7 7700X (8 Cores, 5.4GHz)" },
      { label: "GPU", value: "NVIDIA GeForce RTX 4060 8GB" },
      { label: "RAM", value: "32GB DDR5 5600MHz" },
      { label: "SSD", value: "1TB PCIe 4.0 NVMe" },
    ],
    features: ["24-hour stress test report included", "Clean Windows 11 Pro install", "3-year parts & labor build warranty"],
  },
  {
    id: 7,
    slug: "bravo-arctic-compact-gaming-pc",
    sku: "CUST-BRAVO-02",
    name: "CUSTOM BUILD : Bravo Arctic White Edition - i5 / 16GB / 1TB NVMe",
    shortDescription: "Minimalist white tower tuned for crisp 1080p/1440p gaming and low fan noise.",
    price: 1099.0,
    oldPrice: 1249.0,
    image: IMG_WHITE_PC,
    gallery: [IMG_WHITE_PC, IMG_BLACK_PC],
    inStock: true,
    rating: 4,
    reviewsCount: 9,
    category: "desktop-pcs",
    showcaseGroup: "custom-builds",
    brand: "GIGABYTE",
    description:
      "Clean aesthetics meet responsive performance. Every Bravo Arctic system uses matched white components, tidy rear routing, and calibrated PWM cooling.",
    specs: [
      { label: "CPU", value: "Intel Core i5-13400F (10 Cores)" },
      { label: "GPU", value: "GeForce RTX 4060 White OC" },
      { label: "RAM", value: "16GB DDR4 3600MHz" },
      { label: "SSD", value: "1TB NVMe SSD" },
    ],
    features: ["Whisper-quiet acoustic profile", "Upgradeable dual M.2 slots", "USB-C front panel"],
  },
  {
    id: 8,
    slug: "alpha-esports-pro-rig-240fps",
    sku: "CUST-ALPHA-03",
    name: "CUSTOM BUILD : Alpha Esports Pro Rig - Ryzen 5 / RTX 3060 / 16GB",
    shortDescription: "High-FPS competitive build tuned for Valorant, CS2, Apex Legends, and streaming.",
    price: 949.0,
    oldPrice: 1099.0,
    image: IMG_TOWER,
    gallery: [IMG_TOWER, IMG_BLACK_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 19,
    category: "desktop-pcs",
    showcaseGroup: "custom-builds",
    brand: "ADATA",
    badge: "SALE",
    description:
      "Built around value-per-frame performance so you can push 240Hz monitors without overspending.",
    specs: [
      { label: "CPU", value: "AMD Ryzen 5 5600X (6 Cores)" },
      { label: "GPU", value: "GeForce RTX 3060 12GB" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "SSD", value: "1TB NVMe SSD" },
    ],
    features: ["BIOS XMP & Resizable BAR enabled", "Airflow mesh front panel", "Tool-less side glass"],
  },
  {
    id: 9,
    slug: "delta-studio-silent-workstation",
    sku: "CUST-DELTA-04",
    name: "CUSTOM BUILD : Delta Studio Silent PC - i7 / 32GB / Dual Display Ready",
    shortDescription: "Whisper-quiet productivity tower designed for coding, trading, and office efficiency.",
    price: 1199.0,
    image: IMG_WHITE_PC,
    gallery: [IMG_WHITE_PC, IMG_AIO],
    inStock: false,
    rating: 4,
    reviewsCount: 7,
    category: "desktop-pcs",
    showcaseGroup: "custom-builds",
    brand: "HP",
    description:
      "Built for focus with acoustic foam panels and oversized slow-spin fans that stay under 24dB under load.",
    specs: [
      { label: "CPU", value: "Intel Core i7-13700 (16 Cores)" },
      { label: "RAM", value: "32GB DDR5 5200MHz" },
      { label: "SSD", value: "2TB PCIe 4.0 NVMe" },
      { label: "Ports", value: "HDMI 2.1, DisplayPort 1.4, USB-C" },
    ],
    features: ["Dual 4K monitor support", "2.5G Ethernet & Wi-Fi 6E", "3-year showroom support"],
  },
  {
    id: 10,
    slug: "zenith-4k-ultra-custom-tower",
    sku: "CUST-ZENITH-05",
    name: "CUSTOM BUILD : Zenith 4K Ultra Rig - i9 / RTX 4080 / 64GB DDR5",
    shortDescription: "No-compromise liquid-cooled gaming and 3D rendering flagship built to order.",
    price: 2799.0,
    oldPrice: 3199.0,
    image: IMG_BLACK_PC,
    gallery: [IMG_BLACK_PC, IMG_TOWER],
    inStock: true,
    rating: 5,
    reviewsCount: 14,
    category: "desktop-pcs",
    showcaseGroup: "custom-builds",
    brand: "MSI",
    badge: "NEW",
    description:
      "Our flagship custom rig pairs a 360mm AIO liquid cooler with tuned DDR5 memory and flagship graphics for effortless 4K ultra settings.",
    specs: [
      { label: "CPU", value: "Intel Core i9-13900K (24 Cores)" },
      { label: "GPU", value: "NVIDIA GeForce RTX 4080 16GB" },
      { label: "RAM", value: "64GB DDR5 6000MHz" },
      { label: "Cooling", value: "360mm Liquid AIO Cooler" },
    ],
    features: ["Individually sleeved power cables", "Full thermal benchmark sheet", "Priority VIP support"],
  },

  // --- MSI Laptops ---
  {
    id: 11,
    slug: "msi-gs75-stealth-17-gaming-laptop",
    sku: "MSI-GS75-10SFS",
    name: "MSI GS75 Stealth 17.3\" 300Hz Gaming Laptop - i7 / RTX 2070 Super / 32GB",
    shortDescription: "Expansive 17.3-inch 300Hz display inside an ultra-sleek golden-hinge aluminum body.",
    price: 1999.0,
    oldPrice: 2399.0,
    image: IMG_LAPTOP,
    gallery: [IMG_LAPTOP, IMG_AIO],
    inStock: true,
    rating: 5,
    reviewsCount: 21,
    category: "laptops",
    showcaseGroup: "msi-laptops",
    series: "MSI GS Series",
    brand: "MSI",
    badge: "SALE",
    description: "Thin-bezel gaming brilliance with silky-smooth 300Hz refresh rate and triple M.2 SSD expandability.",
    specs: [
      { label: "Display", value: '17.3" FHD 300Hz 3ms IPS-Level' },
      { label: "CPU", value: "Intel Core i7-10875H" },
      { label: "GPU", value: "RTX 2070 Super Max-Q 8GB" },
      { label: "RAM", value: "32GB DDR4" },
    ],
    features: ["Ultra-light 2.4kg 17-inch frame", "Dynaudio speakers", "Wi-Fi 6 AX201"],
  },
  {
    id: 12,
    slug: "msi-gt76-titan-dt-desktop-replacement",
    sku: "MSI-GT76-DT10",
    name: "MSI GT76 Titan DT 17.3\" 4K - Desktop i9 / RTX 2080 Super / 64GB",
    shortDescription: "True desktop-class overclocked CPU inside a portable four-fan cooling powerhouse.",
    price: 3499.0,
    oldPrice: 3899.0,
    image: IMG_LAPTOP,
    gallery: [IMG_LAPTOP, IMG_BLACK_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 8,
    category: "laptops",
    showcaseGroup: "msi-laptops",
    series: "MSI GT Series",
    brand: "MSI",
    badge: "HOT",
    description: "Built for professionals and enthusiasts who refuse to compromise on portable processing horsepower.",
    specs: [
      { label: "Display", value: '17.3" 4K UHD 100% Adobe RGB' },
      { label: "CPU", value: "Intel Core i9-10900K (Desktop)" },
      { label: "GPU", value: "RTX 2080 Super 8GB" },
      { label: "RAM", value: "64GB DDR4" },
    ],
    features: ["Cooler Boost Titan 4-fan array", "Killer DoubleShot Pro", "Dual power adapter support"],
  },
  {
    id: 13,
    slug: "msi-gl65-leopard-15-gaming-laptop",
    sku: "MSI-GL65-10SEK",
    name: "MSI GL65 Leopard 15.6\" 144Hz - i7 / GTX 1660 Ti / 16GB / 512GB",
    shortDescription: "Best-value 144Hz gaming laptop with per-key RGB keyboard and punchy Giant Speakers.",
    price: 1149.0,
    oldPrice: 1299.0,
    image: IMG_LAPTOP,
    gallery: [IMG_LAPTOP, IMG_TOWER],
    inStock: true,
    rating: 4,
    reviewsCount: 33,
    category: "laptops",
    showcaseGroup: "msi-laptops",
    series: "MSI GL Series",
    brand: "MSI",
    description: "Everyday affordability meets high-refresh gaming performance with dedicated Cooler Boost 5 heat pipes.",
    specs: [
      { label: "Display", value: '15.6" FHD 144Hz Thin Bezel' },
      { label: "CPU", value: "Intel Core i7-10750H" },
      { label: "GPU", value: "GTX 1660 Ti 6GB" },
      { label: "Storage", value: "512GB NVMe SSD" },
    ],
    features: ["Per-key RGB keyboard", "Dedicated thermal pipes", "Dual storage bay upgrade"],
  },
  {
    id: 14,
    slug: "msi-ge66-raider-rgb-gaming-laptop",
    sku: "MSI-GE66-10SFS",
    name: "MSI GE66 Raider 15.6\" 240Hz - i7 / RTX 2070 Super / 32GB / 1TB",
    shortDescription: "Panoramic Aurora lighting bar paired with full-wattage RTX graphics and 99.9Wh battery.",
    price: 2099.0,
    oldPrice: 2299.0,
    image: IMG_LAPTOP,
    gallery: [IMG_LAPTOP, IMG_BLACK_PC],
    inStock: false,
    rating: 5,
    reviewsCount: 16,
    category: "laptops",
    showcaseGroup: "msi-laptops",
    series: "MSI GE Series",
    brand: "MSI",
    badge: "NEW",
    description: "Sci-fi inspired anodized aluminum with panoramic RGB illumination and sustained full-TGP gaming clocks.",
    specs: [
      { label: "Display", value: '15.6" FHD 240Hz IPS' },
      { label: "CPU", value: "Intel Core i7-10875H" },
      { label: "GPU", value: "RTX 2070 Super 8GB" },
      { label: "Battery", value: "99.9Wh Li-Polymer" },
    ],
    features: ["Panoramic Mystic Light bar", "1080p FHD webcam", "SD Express card reader"],
  },
  {
    id: 15,
    slug: "msi-modern-14-creator-notebook",
    sku: "MSI-MOD14-B10",
    name: "MSI Modern 14 Ultralight Productivity Laptop - i5 / 8GB / 512GB SSD",
    shortDescription: "Featherweight 1.3kg aluminum laptop built for students, writers, and remote work.",
    price: 749.0,
    oldPrice: 849.0,
    image: IMG_LAPTOP,
    gallery: [IMG_LAPTOP, IMG_AIO],
    inStock: true,
    rating: 4,
    reviewsCount: 12,
    category: "laptops",
    showcaseGroup: "msi-laptops",
    series: "MSI GS Series",
    brand: "MSI",
    description: "All-day battery efficiency and military-grade durability wrapped in a crisp slim-bezel notebook.",
    specs: [
      { label: "Display", value: '14" FHD IPS-Level' },
      { label: "CPU", value: "Intel Core i5-10210U" },
      { label: "RAM", value: "8GB DDR4" },
      { label: "Weight", value: "1.3 kg" },
    ],
    features: ["Backlit keyboard", "Up to 10-hour battery", "Lay-flat 180-degree hinge"],
  },

  // --- Desktops ---
  {
    id: 16,
    slug: "msi-infinite-s-10th-compact-desktop",
    sku: "MSI-INF-S-10",
    name: "MSI Infinite S 10th Compact Gaming Desktop - i5 / GTX 1650 Super",
    shortDescription: "Space-saving desktop chassis built for smooth 1080p gaming in any bedroom or dorm.",
    price: 799.0,
    oldPrice: 899.0,
    image: IMG_BLACK_PC,
    gallery: [IMG_BLACK_PC, IMG_TOWER],
    inStock: true,
    rating: 4,
    reviewsCount: 10,
    category: "desktop-pcs",
    showcaseGroup: "desktops",
    series: "MSI Infinite Series",
    brand: "MSI",
    description: "Engineered for easy upgrades with desktop-sized components packed into a clean 10-liter frame.",
    specs: [
      { label: "CPU", value: "Intel Core i5-10400F" },
      { label: "GPU", value: "GTX 1650 Super 4GB" },
      { label: "RAM", value: "8GB DDR4" },
      { label: "Storage", value: "512GB SSD" },
    ],
    features: ["Easy-access upgrade panels", "Silent Storm Cooling", "Built-in carry handle"],
  },
  {
    id: 17,
    slug: "msi-codex-r-tempered-glass-tower",
    sku: "MSI-CODEX-R10",
    name: "MSI Codex R 10SC Mid-Tower Gaming PC - i7 / RTX 2060 / 16GB",
    shortDescription: "Standard ATX mid-tower offering massive airflow and effortless future part swaps.",
    price: 1349.0,
    oldPrice: 1499.0,
    image: IMG_TOWER,
    gallery: [IMG_TOWER, IMG_BLACK_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 13,
    category: "desktop-pcs",
    showcaseGroup: "desktops",
    series: "MSI Codex Series",
    brand: "MSI",
    description: "Includes MSI Mystic Light LED control button right on the top panel and a high-airflow perforated front grille.",
    specs: [
      { label: "CPU", value: "Intel Core i7-10700" },
      { label: "GPU", value: "RTX 2060 6GB" },
      { label: "RAM", value: "16GB DDR4 2933MHz" },
      { label: "Storage", value: "1TB NVMe SSD" },
    ],
    features: ["Full ATX upgradeability", "Magnetic dust filters", "Tempered glass window"],
  },
  {
    id: 18,
    slug: "msi-trident-x-white-edition",
    sku: "MSI-TRX-WHT",
    name: "MSI Trident X Plus White Edition - i7 / RTX 2070 / 16GB / 1TB",
    shortDescription: "Refined white vertical tower delivering high-refresh graphics with minimal desk footprint.",
    price: 1599.0,
    image: IMG_WHITE_PC,
    gallery: [IMG_WHITE_PC, IMG_AIO],
    inStock: true,
    rating: 4,
    reviewsCount: 6,
    category: "desktop-pcs",
    showcaseGroup: "desktops",
    series: "MSI Trident Series",
    brand: "MSI",
    description: "Sleek white matte chassis matches clean Scandinavian and creator desk setups.",
    specs: [
      { label: "CPU", value: "Intel Core i7-10700K" },
      { label: "GPU", value: "RTX 2070 8GB" },
      { label: "RAM", value: "16GB DDR4" },
      { label: "Storage", value: "1TB NVMe SSD" },
    ],
    features: ["RGB accent bar", "Dual-chamber cooling", "Wi-Fi 6 ready"],
  },

  // --- Gaming Monitors (All Other Products) ---
  {
    id: 19,
    slug: "msi-optix-mag274qrf-27-165hz-monitor",
    sku: "MSI-OPT-274QRF",
    name: "MSI Optix MAG274QRF 27\" WQHD 165Hz 1ms Rapid IPS Gaming Monitor",
    shortDescription: "Razor-sharp 1440p Rapid IPS panel with 1ms GtG speed and ergonomic height-adjustable stand.",
    price: 429.0,
    oldPrice: 499.0,
    image: IMG_AIO,
    gallery: [IMG_AIO, IMG_LAPTOP],
    inStock: true,
    rating: 5,
    reviewsCount: 29,
    category: "all-other-products",
    showcaseGroup: "monitors",
    brand: "MSI",
    badge: "HOT",
    description: "Rapid IPS technology delivers 4x faster liquid crystal response than conventional panels for blur-free esports visuals.",
    specs: [
      { label: "Size / Resolution", value: '27" 2560 x 1440 (WQHD)' },
      { label: "Refresh Rate", value: "165Hz" },
      { label: "Response Time", value: "1ms GtG" },
      { label: "Panel", value: "Rapid IPS (94% DCI-P3)" },
    ],
    features: ["G-SYNC Compatible", "USB Type-C video input", "Tilt, swivel, pivot & height stand"],
  },
  {
    id: 20,
    slug: "msi-optix-g241-24-144hz-monitor",
    sku: "MSI-OPT-G241",
    name: "MSI Optix G241 24\" Full HD 144Hz 1ms IPS Esports Gaming Monitor",
    shortDescription: "Frameless 24-inch IPS monitor delivering vivid colors and tear-free AMD FreeSync gaming.",
    price: 199.0,
    oldPrice: 249.0,
    image: IMG_AIO,
    gallery: [IMG_AIO],
    inStock: true,
    rating: 4,
    reviewsCount: 41,
    category: "all-other-products",
    showcaseGroup: "monitors",
    brand: "MSI",
    badge: "SALE",
    description: "A favorite for dual-monitor setups thanks to its ultra-narrow bezels, accurate IPS viewing angles, and flicker-free backlight.",
    specs: [
      { label: "Size / Resolution", value: '23.8" 1920 x 1080 (FHD)' },
      { label: "Refresh Rate", value: "144Hz" },
      { label: "Response Time", value: "1ms" },
      { label: "Sync", value: "AMD FreeSync" },
    ],
    features: ["Anti-flicker & Less Blue Light", "Night Vision shadow booster", "VESA 100x100 mountable"],
  },
  {
    id: 21,
    slug: "roccat-vulcan-tkl-mechanical-keyboard",
    sku: "ROC-VUL-TKL",
    name: "ROCCAT Vulcan TKL Pro Optical RGB Mechanical Gaming Keyboard",
    shortDescription: "Tenkeyless brushed aluminum keyboard with ultra-fast linear optical switches.",
    price: 149.0,
    oldPrice: 169.0,
    image: IMG_AIO,
    gallery: [IMG_AIO],
    inStock: true,
    rating: 5,
    reviewsCount: 17,
    category: "all-other-products",
    showcaseGroup: "monitors",
    brand: "ROCCAT",
    description: "Compact tenkeyless layout frees up mouse room while Titan Switch Optical actuation reacts at the speed of light.",
    specs: [
      { label: "Switches", value: "Titan Switch Optical Linear" },
      { label: "Layout", value: "Tenkeyless (TKL)" },
      { label: "Cable", value: "Detachable Braided USB-C" },
      { label: "Lighting", value: "AIMO Per-Key RGB" },
    ],
    features: ["Aircraft-grade aluminum top plate", "Dedicated mixer-style volume wheel", "100M keystroke rating"],
  },
  {
    id: 22,
    slug: "razer-viper-ultimate-wireless-mouse",
    sku: "RZR-VIP-ULT",
    name: "Razer Viper Ultimate Lightweight Wireless Esports Mouse with Dock",
    shortDescription: "74g ambidextrous wireless mouse with Focus+ 20K DPI optical sensor and magnetic charging dock.",
    price: 119.0,
    oldPrice: 149.0,
    image: IMG_WHITE_PC,
    gallery: [IMG_WHITE_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 38,
    category: "all-other-products",
    showcaseGroup: "monitors",
    brand: "Razer",
    description: "Engineered for zero drag and 25% faster HyperSpeed wireless transmission with up to 70 hours of battery life.",
    specs: [
      { label: "Weight", value: "74g" },
      { label: "Sensor", value: "20,000 DPI Focus+ Optical" },
      { label: "Battery", value: "Up to 70 Hours" },
      { label: "Connectivity", value: "HyperSpeed 2.4GHz Wireless" },
    ],
    features: ["Chroma RGB charging dock included", "100% PTFE mouse feet", "On-board 5-profile memory"],
  },
  {
    id: 23,
    slug: "gigabyte-m32u-4k-144hz-monitor",
    sku: "GIG-M32U-4K",
    name: "GIGABYTE M32U 31.5\" 4K UHD 144Hz HDMI 2.1 KVM Gaming Monitor",
    shortDescription: "Crisp 4K gaming and creator panel with built-in KVM switch for seamless laptop & PC control.",
    price: 679.0,
    oldPrice: 799.0,
    image: IMG_AIO,
    gallery: [IMG_AIO],
    inStock: false,
    rating: 5,
    reviewsCount: 14,
    category: "all-other-products",
    showcaseGroup: "monitors",
    brand: "GIGABYTE",
    badge: "NEW",
    description: "Switch between your work laptop and gaming desktop with a single press using the integrated hardware KVM button.",
    specs: [
      { label: "Size / Resolution", value: '31.5" 3840 x 2160 (4K UHD)' },
      { label: "Refresh Rate", value: "144Hz (120Hz via HDMI 2.1)" },
      { label: "Panel", value: "SuperSpeed IPS 1ms" },
      { label: "Extras", value: "Built-in KVM Switch" },
    ],
    features: ["PS5 & Xbox Series X 4K/120Hz ready", "HDR400 certified", "Ergonomic stand"],
  },

  // --- Network Devices ---
  {
    id: 24,
    slug: "gigabyte-ax5400-wifi6-gaming-router",
    sku: "NET-AX5400-01",
    name: "Dual-Band Wi-Fi 6 AX5400 Gaming Router with 2.5G WAN Port",
    shortDescription: "Ultra-low latency wireless routing with dedicated gaming QoS and whole-home coverage.",
    price: 219.0,
    oldPrice: 259.0,
    image: IMG_BLACK_PC,
    gallery: [IMG_BLACK_PC],
    inStock: true,
    rating: 4,
    reviewsCount: 9,
    category: "network-devices",
    brand: "GIGABYTE",
    badge: "NEW",
    description: "Eliminate lag spikes during online matches with OFDMA, MU-MIMO, and hardware packet prioritization.",
    specs: [
      { label: "Speed", value: "Up to 5.4 Gbps Combined" },
      { label: "Ports", value: "1x 2.5G WAN, 4x Gigabit LAN" },
      { label: "Standard", value: "Wi-Fi 6 (802.11ax)" },
    ],
    features: ["Mobile app setup in 3 minutes", "WPA3 security", "Mesh expansion ready"],
  },
  {
    id: 25,
    slug: "mesh-wifi6e-triband-3-pack",
    sku: "NET-MESH-6E3",
    name: "Tri-Band Wi-Fi 6E Whole Home Mesh System (3-Pack) - 6,500 sq ft",
    shortDescription: "Seamless roaming wireless coverage across multi-story homes and offices.",
    price: 389.0,
    oldPrice: 449.0,
    image: IMG_WHITE_PC,
    gallery: [IMG_WHITE_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 22,
    category: "network-devices",
    brand: "HP",
    description: "The clean white vertical nodes blend into living spaces while feeding dedicated 6GHz backhaul traffic between floors.",
    specs: [
      { label: "Coverage", value: "Up to 6,500 sq. ft." },
      { label: "Bands", value: "2.4GHz / 5GHz / 6GHz" },
      { label: "Devices", value: "Supports 150+ concurrent clients" },
    ],
    features: ["Automatic channel optimization", "Built-in parental controls", "Guest Wi-Fi network"],
  },

  // --- Printers & Scanners ---
  {
    id: 26,
    slug: "hp-laserjet-pro-mfp-duplex-printer",
    sku: "PRT-HP-M428",
    name: "HP LaserJet Pro MFP Monochrome All-in-One Laser Printer & Scanner",
    shortDescription: "High-speed duplex printing, copying, and ADF scanning engineered for busy teams.",
    price: 349.0,
    oldPrice: 399.0,
    image: IMG_WHITE_PC,
    gallery: [IMG_WHITE_PC],
    inStock: true,
    rating: 4,
    reviewsCount: 16,
    category: "printers-scanners",
    brand: "HP",
    description: "Prints up to 40 pages per minute with crisp razor-sharp text and automatic two-sided document scanning.",
    specs: [
      { label: "Print Speed", value: "40 ppm (Mono)" },
      { label: "Functions", value: "Print, Copy, Scan, Duplex" },
      { label: "Connectivity", value: "Wi-Fi, Ethernet, USB, AirPrint" },
    ],
    features: ["50-sheet Auto Document Feeder", "2.7-inch color touchscreen", "Low-energy Eco mode"],
  },

  // --- PC Parts ---
  {
    id: 27,
    slug: "adata-xpg-spectrix-d50-32gb-ddr4",
    sku: "PRT-ADATA-32G",
    name: "ADATA XPG Spectrix D50 32GB (2x16GB) DDR4 3600MHz RGB Memory Kit",
    shortDescription: "Heavy-duty metal heatsink RAM tuned for Intel XMP 2.0 and AMD Ryzen platforms.",
    price: 109.0,
    oldPrice: 139.0,
    image: IMG_TOWER,
    gallery: [IMG_TOWER],
    inStock: true,
    rating: 5,
    reviewsCount: 27,
    category: "pc-parts",
    brand: "ADATA",
    badge: "SALE",
    description: "Geometric anodized aluminum spreaders keep temperatures cool while synchronized RGB bars match major motherboard suites.",
    specs: [
      { label: "Capacity", value: "32GB (2 x 16GB)" },
      { label: "Speed", value: "DDR4-3600 CL18" },
      { label: "Warranty", value: "Limited Lifetime" },
    ],
    features: ["Intel XMP 2.0 ready", "Low-profile compatibility", "Customizable RGB sync"],
  },
  {
    id: 28,
    slug: "thermaltake-toughpower-gf1-850w-psu",
    sku: "PRT-TT-850W",
    name: "Thermaltake Toughpower GF1 850W 80+ Gold Fully Modular Power Supply",
    shortDescription: "Ultra-quiet hydraulic bearing fan with Japanese 105°C capacitors and 10-year warranty.",
    price: 139.0,
    oldPrice: 159.0,
    image: IMG_BLACK_PC,
    gallery: [IMG_BLACK_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 31,
    category: "pc-parts",
    brand: "Thermaltake",
    description: "Smart Zero Fan pauses airflow under 30% load for silent desktop computing and clean cable management.",
    specs: [
      { label: "Wattage", value: "850W Continuous" },
      { label: "Efficiency", value: "80 PLUS Gold" },
      { label: "Cabling", value: "Fully Modular Flat Black" },
    ],
    features: ["100% Japanese capacitors", "Zero-RPM quiet mode", "10-year manufacturer warranty"],
  },
  {
    id: 29,
    slug: "gigabyte-rtx-4060-eagle-oc-8gb",
    sku: "PRT-GIG-4060",
    name: "GIGABYTE GeForce RTX 4060 Eagle OC 8GB Triple-Fan Graphics Card",
    shortDescription: "Next-gen DLSS 3 frame generation and efficient triple-fan Windforce cooling.",
    price: 329.0,
    oldPrice: 369.0,
    image: IMG_TOWER,
    gallery: [IMG_TOWER],
    inStock: true,
    rating: 5,
    reviewsCount: 19,
    category: "pc-parts",
    brand: "GIGABYTE",
    badge: "HOT",
    description: "Ideal drop-in upgrade for 1080p ultra and 1440p high-refresh gaming with ultra-low power draw.",
    specs: [
      { label: "VRAM", value: "8GB GDDR6" },
      { label: "Cooling", value: "Windforce 3x Alternate Spinning" },
      { label: "Outputs", value: "2x DisplayPort 1.4a, 2x HDMI 2.1a" },
    ],
    features: ["DLSS 3 AI Frame Generation", "Protection metal backplate", "Dual BIOS Silent/OC"],
  },

  // --- Repairs & Services ---
  {
    id: 30,
    slug: "express-pc-diagnostic-thermal-tuneup",
    sku: "SRV-DIAG-01",
    name: "Express PC Diagnostic, Deep Dust Clean & Thermal Repaste Service",
    shortDescription: "Same-day bench inspection covering thermals, storage health, RAM stability, and cooling refresh.",
    price: 89.0,
    image: IMG_BLACK_PC,
    gallery: [IMG_BLACK_PC],
    inStock: true,
    rating: 5,
    reviewsCount: 44,
    category: "repairs",
    brand: "MSI",
    badge: "NEW",
    description: "Drop off your laptop or tower at our showroom and our certified technicians will diagnose bottlenecks, clean fans, apply fresh high-conductivity thermal paste, and deliver a full health report.",
    specs: [
      { label: "Turnaround", value: "Same Day / 24 Hours" },
      { label: "Includes", value: "Full Hardware Diagnostics + Thermal Paste" },
      { label: "Warranty", value: "90-Day Service Guarantee" },
    ],
    features: ["No fix, no fee diagnostic option", "Dust filter & fan deep clean", "BIOS & driver update check"],
  },
  {
    id: 31,
    slug: "ssd-ram-upgrade-data-migration",
    sku: "SRV-UPG-02",
    name: "SSD / RAM Hardware Upgrade & Seamless OS Data Migration",
    shortDescription: "Boost boot times up to 5x while keeping every file, app, and browser bookmark intact.",
    price: 69.0,
    image: IMG_LAPTOP,
    gallery: [IMG_LAPTOP],
    inStock: true,
    rating: 5,
    reviewsCount: 28,
    category: "repairs",
    brand: "ADATA",
    description: "Bring your existing device and upgrade hardware; we handle physical installation, drive cloning, and verification tests.",
    specs: [
      { label: "Turnaround", value: "2 - 4 Hours" },
      { label: "Devices", value: "Windows Laptops, Desktops, All-in-Ones" },
      { label: "Data Safety", value: "Verified Bit-for-Bit Clone" },
    ],
    features: ["Zero data loss process", "Post-upgrade speed test", "Showroom drop-off or courier"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "My first order arrived today in perfect condition. From the time I sent a question about the item to making the purchase, to the shipping and now the delivery, your company stays in touch. Such great service. I look forward to shopping on your site in the future and would highly recommend it.",
    author: "Tama Brown",
    role: "Verified Buyer",
  },
  {
    id: 2,
    quote:
      "Ordered a custom workstation for video editing and the team walked me through every part choice. Cable management was spotless, thermals stay whisper quiet under load, and it booted ready to work out of the box.",
    author: "Daniel Chen",
    role: "Motion Designer",
  },
  {
    id: 3,
    quote:
      "Picked up an MSI GS66 Stealth and an Optix 165Hz monitor during the EOFY sale. Fast dispatch, honest pricing, and their showroom support answered my setup questions within an hour.",
    author: "Sarah Mitchell",
    role: "Software Engineer",
  },
  {
    id: 4,
    quote:
      "Had my gaming laptop cleaned and repasted here after temperatures climbed past 95°C. Came back running 18°C cooler and completely silent on idle. Easily my go-to local tech store.",
    author: "Omar Hassan",
    role: "Returning Customer",
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 1,
    image: IMG_BLACK_PC,
    caption:
      "If you've recently made a desktop PC or laptop purchase, you might want to consider adding peripherals to enhance your home office setup, your gaming experience, or your productivity.",
    date: "01.09.2026",
    href: "/all-other-products",
  },
  {
    id: 2,
    image: IMG_LAPTOP,
    caption:
      "As a gamer, superior sound counts for a lot. You need to hear enemies creeping up from behind you or a stealth attack in real time with crystal-clear directional audio.",
    date: "04.09.2026",
    href: "/laptops",
  },
  {
    id: 3,
    image: IMG_WHITE_PC,
    caption:
      "Compact Arctic White builds are back in stock! Clean desk aesthetics meet silent dual-chamber cooling without sacrificing high frame rates in 1440p.",
    date: "08.09.2026",
    href: "/desktop-pcs",
  },
  {
    id: 4,
    image: IMG_TOWER,
    caption:
      "Thinking about upgrading your GPU or power supply this season? Check our quick compatibility checklist before ordering to guarantee smooth airflow and fit.",
    date: "12.09.2026",
    href: "/pc-parts",
  },
  {
    id: 5,
    image: IMG_AIO,
    caption:
      "Rapid IPS 165Hz vs. curved VA panels — we broke down real-world motion clarity, color accuracy, and viewing angles in our latest showroom comparison.",
    date: "16.09.2026",
    href: "/all-other-products",
  },
  {
    id: 6,
    image: IMG_LAPTOP,
    caption:
      "Keep your laptop running cool and quiet all year round. Book an express thermal repaste and deep dust clean with same-day turnaround at our showroom.",
    date: "20.09.2026",
    href: "/repairs",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 1,
    category: "Orders & Shipping",
    question: "How fast do orders ship?",
    answer:
      "In-stock orders placed before 2:00 PM Mon–Thu dispatch the same business day via insured courier. Standard delivery takes 2–5 business days, and showroom pickup is usually ready within 2 hours.",
  },
  {
    id: 2,
    category: "Orders & Shipping",
    question: "Do you offer interest-free financing with Zip?",
    answer:
      "Yes! Eligible orders qualify for up to 6 months interest-free financing through Zip. Simply select Zip at checkout to view your monthly installment plan.",
  },
  {
    id: 3,
    category: "Warranty & Returns",
    question: "What warranty comes with custom builds and ex-display units?",
    answer:
      "All new custom builds include a comprehensive 3-year parts and labor warranty. Professionally inspected ex-display units include a 12-month store warranty unless stated otherwise.",
  },
  {
    id: 4,
    category: "Warranty & Returns",
    question: "Can I return or exchange a product if I change my mind?",
    answer:
      "Unopened items in original packaging can be returned or exchanged within 14 days of delivery. Contact our support team with your order number to initiate a quick return authorization.",
  },
  {
    id: 5,
    category: "Repairs & Upgrades",
    question: "Do I need an appointment for PC repairs or upgrades?",
    answer:
      "Walk-ins are welcome Mon–Thu between 9:00 AM and 5:30 PM, though booking ahead via our Contact page guarantees priority bench time for same-day diagnostics.",
  },
  {
    id: 6,
    category: "Custom Builds",
    question: "Can I request specific parts in a custom desktop build?",
    answer:
      "Absolutely. Reach out with your budget, preferred resolution, and workload, and our technicians will verify part clearance, power headroom, and cooling before sending a transparent quote.",
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}
