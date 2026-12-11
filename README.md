# Amazon Web Clone (`amazon.in` UI + Interactive Storefront)

A multi-page Amazon storefront clone built with **HTML5, CSS3, and Vanilla JavaScript**, featuring authentic Amazon styling, persistent shopping cart, order tracking, sign-in/registration, and a full Customer Service & Complaint Center.

## Pages Included

1. **`index.html` — Amazon Home Page**
   - Authentic Amazon primary navbar (`#131921`) + sub-navigation bar (`#232f3e`)
   - Live search autocomplete dropdown, location pincode modal, Account & Lists popover, and slide-out **All Departments** drawer
   - Interactive 4-slide Hero Carousel, overlapping 2×2 category showcase cards, horizontal **Today's Deals** strip, and **Best Sellers** product cards with Quick View modal
2. **`deals.html` — Today's Deals & Product Catalog** *(New)*
   - Filter by department (`Electronics`, `Fashion`, `Gaming`, `Beauty`, `Gifts & Toys`), price range, Prime eligibility, rating, and discount %
   - Instant sorting (`Featured`, `Price Low/High`, `Top Rated`, `Highest Discount`)
3. **`signin.html` — Amazon Sign-In & Create Account**
   - Authentic white Amazon auth card with Sign In / Create Account mode toggle, password visibility toggle, inline validation, and 1-click Demo Sign-In
   - Syncs signed-in user greeting across every page (`Hello, <Name>`)
4. **`cart.html` — Shopping Cart & Checkout** *(New)*
   - Quantity controls, select/deselect items, gift checkbox, **Save for later**, and promo codes (`AMAZON10`, `PRIME50`)
   - Interactive **Proceed to Buy** checkout modal that places real orders into `Your Orders`
5. **`order.html` — Returns & Orders**
   - Searchable & filterable order history (`Orders`, `Not Yet Shipped & In Transit`, `Delivered`, `Cancelled`)
   - **Track Package** shipment timeline modal, **View Invoice** printable tax invoice, **Buy it again**, and deep-links to file complaints on any order
6. **`complaint.html` — Customer Service & Complaint Center** *(New)*
   - Quick-select issue cards (Late Delivery, Damaged Item, Refund Delay, Payment Issue, Account Security, Report Seller)
   - Interactive complaint submission form linked with Order IDs + photo attachment preview
   - Live **Complaint Ticket Tracker** (`Open`, `In Review`, `Resolved`) with follow-up comments and self-service FAQ accordion

## How to Run in VS Code

1. Open the `amazon_web_clone` folder in **VS Code**.
2. Right-click `index.html` and click **Open with Live Server** (or simply open `index.html` in any browser).
3. To share updates with teammates on GitHub:
   ```bash
   git add .
   git commit -m "Upgrade Amazon UI and add deals, cart, and complaint pages"
   git push origin main
   ```
