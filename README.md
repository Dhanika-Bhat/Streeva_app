# 🌸 Streeva – Women Entrepreneur Platform

A full-stack e-commerce platform built to empower **women entrepreneurs** by providing a digital marketplace where they can showcase products, connect with customers, and grow their businesses.

---

## 📖 Table of Contents

- About
- Features
- Screenshots
- Tech Stack
- Installation
- Environment Variables
- Running the Application
- Demo Credentials
- Project Structure
- Contributing

---

# ✨ About

Streeva is a modern full-stack marketplace dedicated to supporting women entrepreneurs. The platform enables sellers to create stores, manage products, and reach customers, while shoppers can discover businesses, browse products, receive AI-powered recommendations, and explore inspiring stories from women entrepreneurs.

---

# 🚀 Features

- 🛍️ Browse products across multiple categories.
- 🗺️ Discover women-owned businesses using an interactive map.
- 📊 Entrepreneur dashboard for managing products and orders.
- 🤖 AI-powered chatbot for recommendations and support.
- 🔐 Secure JWT authentication with role-based access control.
- 📖 Stories section highlighting inspiring women entrepreneurs.

---

# 📸 Screenshots

## 🏠 Home Page

![Home](assets/home.png)

---

## 🔐 Login

![Login](assets/login.png)

---

## 📝 Sign Up

![Sign Up](assets/signup.png)

---

## 🛒 Marketplace

![Marketplace](assets/market.png)

---

## 🗺️ Store Discovery

![Store Discovery](assets/map.png)

---

## 🤖 AI Assistant

![AI Assistant](assets/chatbot.png)

---

## 📖 Stories

![Stories](assets/stories.png)

---

# 🛠️ Tech Stack

| Category | Technologies |
|-----------|--------------|
| Frontend | React (Vite), React Router, Lucide Icons, Framer Motion |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT Authentication |
| AI | Google Gemini API |
| Maps | Google Maps API |

---

# 📦 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Streeva_app
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file and add the required environment variables.

```env
MONGODB_URI=
JWT_SECRET=
GEMINI_API_KEY=
GOOGLE_MAPS_API_KEY=
```

---

# 🌱 Seed the Database (Optional)

```bash
npm run seed
```

This command creates demo stores and products for testing.

---

# ▶️ Running the Application

From the project root, run:

```bash
npm run dev
```

The application will start on:

| Service | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

---

# 🔑 Demo Credentials

## 👤 Customer

```
Email: demo@streeva.com
Password: password123
```

## 🛍️ Entrepreneur

```
Emails:
priya@streeva.com
anita@streeva.com
meera@streeva.com

Password:
password123
```

---

# 📁 Project Structure

```text
Streeva_app/
│
├── assets/
│   ├── home.png
│   ├── login.png
│   ├── signup.png
│   ├── market.png
│   ├── map.png
│   ├── chatbot.png
│   └── stories.png
│
├── client/
├── server/
├── README.md
├── package.json
└── .env.example
```

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature
```

3. Commit your changes.

```bash
git commit -m "docs: improve README"
```

4. Push the branch.

```bash
git push origin feature/your-feature
```

5. Open a Pull Request.

---

# ❤️ Authors

Built with ❤️ to support women entrepreneurs.

Created by **Dhanika-Bhat** and **Yash**

---

_Last Updated: 2026-04-28_