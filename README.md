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
                    React + Vite
                         │
                  Axios REST API
                         │
              Spring Boot Backend
                         │
             Spring Security + JWT
                         │
                 Spring Data JPA
                         │
                   PostgreSQL
```

---

# 🛠 Tech Stack

| Frontend     | Backend         | Database   | DevOps & Tools |
| ------------ | --------------- | ---------- | -------------- |
| React 19     | Java 21         | PostgreSQL | Git            |
| Vite         | Spring Boot     |            | GitHub         |
| Tailwind CSS | Spring Security |            | Render         |
| Material UI  | Hibernate       |            | Postman        |
| React Router | JWT             |            | IntelliJ IDEA  |
| Axios        | Maven           |            | VS Code        |
| Recharts     | REST APIs       |            |                |

---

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
