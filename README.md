# 🌸 Let There Be Fragrance

An online shop for Let There Be Fragrance, a niche fragrance house. Shoppers browse the catalogue, filter and sort it, and open a fragrance to pick a size and quantity. With an account they keep a wishlist and a shopping bag, pay by card through Stripe Checkout (in AED), and see their past orders on their account page.

- **Live demo:** https://let-there-be-fragrance.vercel.app

<img width="1680" alt="Let There Be Fragrance home page" src="https://github.com/user-attachments/assets/8d941d71-de54-43cc-8518-f40b9e2226a0" />

<br>

## How it works

### For shoppers

1. **Browse.** The home page shows fragrances for her, for him and unisex, the 2025 collection and the four best sellers. The **catalogue** lists every fragrance.
2. **Filter and sort.** Filter by 2025 collection, for her, for him or unisex, and sort A to Z, Z to A, by price or by best selling. Filters live in the URL (`/catalogue?filter=for+her&sort=low+to+high`), so links to a filtered list work.
3. **Open a fragrance** (`/product/<id>`). Pick a size (50, 80 or 100 ml) and a quantity, add it to the bag or the wishlist, and see up to four similar fragrances (same concentration or same gender).
4. **Sign up** with name, email, password, phone and address. Supabase sends a confirmation email, and the account can sign in once the email is confirmed.
5. **Check out.** The bag shows the subtotal (shipping is free). **Checkout** opens Stripe Checkout. After paying, Stripe sends the shopper to `/orderconfirmation`, which saves the order and empties the bag.
6. **Account page.** See past orders, and edit name, email, phone and address.

Without an account, shoppers can browse but not use the bag or wishlist.

### Pages

| Path                 | What it shows                                                     |
| -------------------- | ----------------------------------------------------------------- |
| `/`                  | Home: collections, best sellers, about us                         |
| `/catalogue`         | Every fragrance, with filters and sorting                         |
| `/product/[id]`      | One fragrance: size, quantity, bag, wishlist, similar fragrances  |
| `/about`             | The brand's story                                                 |
| `/signup`, `/signin` | Create an account, sign in                                        |
| `/emailconfirmation` | Where the confirmation email lands; shows an error or goes home   |
| `/account`           | Orders, account details, address book                             |
| `/orderconfirmation` | Thank-you page after paying; saves the order                      |
| `/forgetpassword`    | Placeholder. The reset form is written but commented out          |

The side menu also links to `/contact` and `/faq`, which don't exist yet.

<br>

## Tech stack

| Part      | What                                                                              |
| --------- | --------------------------------------------------------------------------------- |
| Framework | Next.js 15 (App Router for pages, one Pages Router API route), React 19, TypeScript |
| Styling   | Tailwind CSS v4, Framer Motion, lucide-react icons, sonner toasts                 |
| Data      | Supabase: Postgres database and email/password auth (`@supabase/ssr`)             |
| Payments  | Stripe Checkout                                                                   |
| Forms     | react-phone-number-input, react-country-region-selector                           |
| Tooling   | ESLint (`eslint-config-next`)                                                     |

<br>

## Project structure

```
LetThereBeFragrance/
├─ public/                     # images and the about-page video
└─ src/
   ├─ app/                     # pages (App Router), each with its client components
   ├─ pages/api/
   │  └─ createCheckoutSession.ts   # POST: creates the Stripe Checkout session
   ├─ components/              # cards, layout (nav bar, side panels, footer), buttons
   ├─ context/                 # Auth, ShoppingBag and Wishlist providers
   ├─ types/                   # Fragrance, ShoppingBag, Wishlist, Order
   └─ utils/
      ├─ general/              # server actions: auth, fragrances, bag, wishlist, orders
      └─ supabase/             # Supabase clients for the browser and the server
```

### How the parts fit together

- **Reading and writing data.** Pages and providers call **server actions** in [`src/utils/general`](src/utils/general). Each one makes a Supabase client from the request's cookies, so it runs as the signed-in user (or anonymously when signed out).
- **Signing in** happens in the browser with the Supabase client, which stores the session in cookies the server can read.
- **Signing up** is a server action. It creates the user, then saves their address with the service-role key. If saving the address fails, it deletes the new user again.
- **Shared state.** `AuthProvider` loads the session and address, and `ShoppingBagProvider` and `WishlistProvider` load the bag and wishlist from the database whenever the user changes.
- **Paying.** The bag panel posts product ids and quantities to `/api/createCheckoutSession`. The route looks up each product's name, image and price in the database and creates a Stripe Checkout session in AED.

### Data model

The schema isn't in this repo; it lives in the Supabase project. The code uses these tables:

| Table        | Columns the code uses                                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `product`    | `id`, `name`, `price`, `concentration`, `gender`, `stocks`, `sales`, `image`, `description`, `reviews`, `metadata` (`collection`, `offer`) |
| `address`    | `id` (the user's id), `country`, `region`, `address`                                                                        |
| `bag`        | `id`, `user_id`, `product_id`, `quantity`, `size`                                                                           |
| `wishlist`   | `user_id`, `product_id`                                                                                                     |
| `order`      | `id`, `user_id`, `total_price`, `status` (new orders are `pending`)                                                         |
| `order_item` | `order_id`, `product_id`, `quantity`, `size`                                                                                |

Name, phone and display name are stored in the Supabase user's metadata.

### API

| Method | Path                         | Does                                                                                             |
| ------ | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| POST   | `/api/createCheckoutSession` | `{ "items": [{ "id", "quantity" }] }` → `{ "url" }` of a Stripe Checkout page, priced from the database |

### Security

- **Prices come from the database.** Checkout and saved orders use the prices in the `product` table, never prices sent by the browser.
- **The user comes from the session.** Server actions read the signed-in user from the session cookie (`supabase.auth.getUser()`), never from a value the browser sends, and only touch that user's bag, wishlist, orders and address.
- **Secret keys stay on the server.** `STRIPE_SECRET_KEY` and `SUPABASE_SERVICE_ROLE_KEY` have no `NEXT_PUBLIC_` prefix, so they never reach the browser. The service-role key is used only while signing up.
- **Row-level security** in Supabase should limit `bag`, `wishlist`, `order`, `order_item` and `address` to their owner. Those policies live in the Supabase project, not in this repo.

<br>

## Running it locally

Requires **Node 18.18+** (Next.js 15's minimum) and a Supabase project with the tables above, plus a Stripe account (test mode is fine).

```bash
npm install
# create .env.local with the variables below
npm run dev          # http://localhost:3000
```

### Environment variables

Put these in `.env.local` (all `.env*` files are git-ignored):

| Variable                        | What it is                                                          | Example                    |
| ------------------------------- | ------------------------------------------------------------------- | -------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Your Supabase project URL                                           | `https://<ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (public by design)                                | `<anon-key>`               |
| `SUPABASE_SERVICE_ROLE_KEY`     | Supabase service-role key, server only. Used to save the address at sign-up | `<service-role-key>` |
| `STRIPE_SECRET_KEY`             | Stripe secret key, server only                                      | `sk_test_...`              |

Product images load from the Supabase storage domain set in [`next.config.ts`](next.config.ts). Change it if you use your own project.

The sign-up confirmation email links to `http://localhost:3000/emailconfirmation` (set in [`authServer.ts`](src/utils/general/authServer.ts)). Change it before using sign-up on a deployed site.

### Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

There are no automated tests.

<br>

## Deploying

The live demo runs on Vercel. Set the four environment variables above in the hosting provider, and `npm run build` then `npm run start` (or the provider's Next.js preset) serves it.
