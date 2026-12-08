# 🛒 BazarDor – Daily Market Price Tracker

**BazarDor** is a web application that helps users track and compare the prices of essential daily products across different local markets in Bangladesh.

🔗 **Live Demo:** [Visit BazarDor](https://bazardor-web-application.vercel.app/)

---

## 📌 Project Overview

BazarDor makes it easier for people to stay informed about everyday market prices. Users can explore essential products, track price increases and decreases, and compare product prices across different local markets.

The platform provides product details and market-wise price comparisons so users can make better purchasing decisions.

## ✨ Key Features

- **Product Price Tracking:** Explore the latest prices of essential daily products.
- **Price History:** Track how product prices have increased or decreased over time.
- **Market-wise Price Comparison:** Compare the prices of the same product across different local markets.
- **Product Details:** View detailed product information and price comparisons.
- **User Authentication:** Sign up and sign in using email and password.
- **Social Authentication:** Sign in with Google and GitHub.
- **Protected Routes:** Restrict access to authorized users for protected pages.
- **Responsive Design:** Enjoy a user-friendly experience across different devices.

## 🛠️ Technologies Used

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend & Database
- MongoDB
- Better Auth

### Authentication
- Better Auth
- Google OAuth
- GitHub OAuth
- Email & Password Authentication

### Additional Tools
- React Hot Toast
- React Icons

## 📸 Screenshots

### 🏠 Home Page

![BazarDor Home Page](./screenshots/home.jpeg)

### 🛍️ Products Page

![BazarDor Products Page](./screenshots/products.png)

### 📦 Product Details Page

![BazarDor Product Details Page](./screenshots/product-details.jpeg)

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd bazardor-web-application
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory and add the required environment variables.

```env
# Database
MONGODB_URI=

# Better Auth
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

# Google OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# GitHub OAuth
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

Add any additional environment variables required by your project configuration.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Screenshots Structure

Keep your screenshots inside a `screenshots` folder in the project root:

```text
bazardor-web-application/
├── screenshots/
│   ├── home.png
│   ├── products.png
│   └── product-details.png
├── src/
├── public/
├── package.json
└── README.md
```

## 🚀 Future Improvements

- Add more local markets and product categories.
- Improve historical price tracking with interactive charts.
- Provide more detailed market-wise price analytics.
- Add advanced product search and filtering.

---

**BazarDor – Know the Price. Compare the Market. Shop Smarter.**