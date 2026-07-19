<div align="center">

# 💰 MoneyManager

**A modern full-stack personal finance management application built with React, Spring Boot, and PostgreSQL.**

Track income, expenses, budgets, and financial insights through a clean dashboard with secure authentication and real-time analytics.

![Java](https://img.shields.io/badge/Java-21-red?style=for-the-badge)
![Spring Boot](https://img.shields.io/badge/SpringBoot-3.x-6DB33F?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-38BDF8?style=for-the-badge)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange?style=for-the-badge)

</div>

---

## ✨ Features

### 🔐 Authentication

* Secure User Registration & Login
* JWT Authentication
* Password Encryption
* Protected Routes
* Persistent Login Session

### 💳 Transaction Management

* Add, Update & Delete Transactions
* Income & Expense Tracking
* Pagination
* Search & Filtering
* Sorting

### 📊 Analytics Dashboard

* Financial Overview
* Income vs Expense Charts
* Monthly Statistics
* Recent Transactions
* Dashboard Summary Cards

### 🗂 Category Management

* Custom Categories
* Category-wise Expense Tracking
* Financial Insights

---

# 🏗 System Architecture

```text
                          ┌─────────────────────┐
                          │     React + Vite    │
                          │  Tailwind • MUI     │
                          └──────────┬──────────┘
                                     │
                               Axios REST API
                                     │
                          ┌──────────▼──────────┐
                          │   Spring Boot API   │
                          │  Spring Security    │
                          │       JWT Auth      │
                          └──────────┬──────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    │                                 │
                    ▼                                 ▼
             PostgreSQL Database                Redis Cache
          (Persistent Storage)          (Sessions • Frequently
                                          Accessed Data • Caching)
```

---

# ⚡ Tech Stack

| Category       | Technologies                                                             |
| -------------- | ------------------------------------------------------------------------ |
| **Frontend**   | React 19, Vite, Tailwind CSS, Material UI, React Router, Axios, Recharts |
| **Backend**    | Java 21, Spring Boot, Spring Security, Spring Data JPA, Hibernate, JWT   |
| **Database**   | PostgreSQL                                                               |
| **Caching**    | Redis                                                                    |
| **Deployment** | Render                                                                   |
| **Tools**      | Git, GitHub, Postman, IntelliJ IDEA, VS Code                             |

---

# 🔄 Application Flow

```text
                        User
                          │
                          ▼
                  React Frontend
                          │
                      Axios API
                          │
                          ▼
                Spring Boot Backend
                          │
              ┌───────────┴───────────┐
              │                       │
              ▼                       ▼
        Redis Cache             PostgreSQL
      (Fast Data Access)     (Persistent Data)
```

---

# 🚀 Key Highlights

* 🔐 Secure JWT Authentication with Spring Security
* 📊 Interactive Analytics Dashboard
* 💳 Income & Expense Management
* ⚡ Redis Caching for Faster Data Retrieval
* 🗃 PostgreSQL for Persistent Storage
* 📱 Responsive UI with React & Tailwind CSS
* 🔍 Search, Filtering & Pagination
* ☁️ Cloud Deployment on Render
* 🏗 Layered Backend Architecture
* 📈 Production-Oriented Full Stack Application

---

# 📂 Backend Architecture

```text
Controller
     │
     ▼
Service Layer
     │
     ▼
Redis Cache
     │
     ├────────────── Cache Hit ──────────────► Response
     │
     ▼ Cache Miss
Repository
     │
     ▼
PostgreSQL
```

---

# 🌟 Why Redis?

MoneyManager uses **Redis** as an in-memory cache to improve application performance by reducing repetitive database queries for frequently accessed data. This helps decrease response times, lowers database load, and provides a smoother user experience as the application scales.


# 📂 Project Structure

```text
MoneyManager
│
├── frontend
│   ├── components
│   ├── pages
│   ├── hooks
│   ├── context
│   ├── services
│   ├── utils
│   └── assets
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── entity
│   ├── security
│   ├── dto
│   ├── config
│   └── exception
│
├── screenshots
├── docs
└── README.md
```

---

# 🔄 Request Flow

```text
Browser
    │
    ▼
React UI
    │
Axios
    │
REST API
    │
Spring Boot
    │
Service Layer
    │
Repository
    │
PostgreSQL
```

---

# 🔐 Authentication Flow

```text
User Login
     │
     ▼
Spring Security
     │
JWT Generated
     │
Stored in Browser
     │
───────────────
Every API Request
     │
JWT Filter
     │
Authentication
     │
Controller
```

---

# 🗄 Database Design

```text
User
────
id
name
email
password
│
│ 1
│
▼
Transaction
────────────
id
amount
type
category
date
description
user_id
```

---

# 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/<your-username>/MoneyManager.git
```

---

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# ⚙ Environment Variables

### Backend

```properties
DB_URL=
DB_USERNAME=
DB_PASSWORD=
JWT_SECRET=
JWT_EXPIRATION=
FRONTEND_URL=
```

### Frontend

```env
VITE_API_URL=
```

---

# 📸 Screenshots

> Add screenshots here

```
screenshots/
│
├── login.png
├── dashboard.png
├── analytics.png
├── transactions.png
└── categories.png
```

---

# 🚧 Future Improvements

* Budget Planner
* Recurring Transactions
* CSV / PDF Export
* Dark Mode
* Multi-Currency Support
* Email Notifications
* Progressive Web App (PWA)
* Docker Support

---

# 👨‍💻 Author

**Dev Dhama**

* LinkedIn: https://linkedin.com/in/dev-dhama
* GitHub: https://github.com/<your-username>
* Portfolio: https://<your-portfolio>

---

<div align="center">

⭐ If you found this project interesting, consider giving it a star!

</div>
