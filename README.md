# Tech Store

A polished, responsive e-commerce storefront for gaming PCs, laptops, components, monitors, and accessories. Built with Next.js App Router, React, and TypeScript, Tech Store includes a product catalog, category browsing, detailed product pages, shopping cart, wishlist, account dashboard, and a demo checkout flow.

## Highlights

- Responsive storefront with a full-width hero carousel and product showcase sections
- Category-based catalog with filtering and sorting
- Dynamic product detail pages with specifications, color options, and related products
- Persistent shopping cart and wishlist using browser local storage
- Cart quantity controls, subtotal calculation, shipping options, tax, and order totals
- Demo checkout with shipping-address validation and payment-method selection
- Account dashboard with wishlist, order history, addresses, and newsletter controls
- Search overlay and stock/status messaging across the shopping experience
- Mobile-friendly navigation and curated brand, testimonial, news, and service sections
- Static product data and Next.js static route generation for predictable storefront content

## Tech Stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **UI:** React 19
- **Styling:** Tailwind CSS 4
- **Icons:** React Icons
- **State:** React Context with local-storage persistence
- **Fonts:** Geist, Geist Mono, and Poppins

## Pages and Routes

| Route | Purpose |
| --- | --- |
| `/` | Storefront with hero, promotions, product showcases, brands, news, and testimonials |
| `/products` | Complete product catalog |
| `/products/[slug]` | Product detail and specifications |
| `/[category]` | Category-specific product catalog |
| `/cart` | Cart review and quantity management |
| `/checkout` | Validated demo checkout and order summary |
| `/account` | Account dashboard, wishlist, orders, addresses, and newsletter preferences |
| `/about` | Store and showroom information |
| `/contact` | Customer support and contact page |
| `/faq` | Frequently asked questions |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm, pnpm, Yarn, or Bun

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Open [Link](https://tech-store-kappa-livid.vercel.app/).

### Production Build

```bash
npm run build
npm start
```

### Quality Check

```bash
npm run lint
```

## Project Structure

```text
app/
├── [category]/       # Category catalog route
├── account/          # Account dashboard
├── cart/             # Shopping cart
├── checkout/         # Demo checkout flow
├── components/       # Shared storefront components
├── context/          # Cart and wishlist context
├── data/             # Product and category data
├── products/         # Product catalog and detail routes
├── about/            # About page
├── contact/          # Contact page
├── faq/              # FAQ page
└── layout.tsx        # Global layout and providers
public/
├── Images/           # Product and promotional images
└── logos/            # Brand and service logos
```

## Product and Cart Data

Products are stored in `app/data/products.ts`. The cart and wishlist are synchronized across the app through `CartContext` and persisted under these local-storage keys:

- `tech-store-cart-v1`
- `tech-store-wishlist-v1`

## Demo Behavior

This is a front-end storefront implementation. Checkout is intentionally demonstrative: it validates form inputs, generates a demo order reference, and clears the cart, but it does **not** process real payments or send order emails. Account and order content are also demo data; authentication and a backend commerce service have not been included.

## Deployment

The project can be deployed on any platform that supports Next.js.

For Vercel:

1. Import the repository.
2. Select the Next.js framework preset.
3. Use the default build settings.
4. Deploy from the `main` branch.

## License

License details have not been specified for this project.
