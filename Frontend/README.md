# Next Admin Dashboard with Authentication

This project is a **React-based Admin Dashboard** that includes authentication, multilingual support (English & Persian), and product management with validation.  
It is built with **Next ,React, React Router, React Hook Form, Yup, i18next**

---

## 🚀 Features

- 🔐 Authentication (Login & Signup) with protected routes
- 🌍 Multilingual support (English & Persian with i18next)
- 📦 Product management (CRUD with validation using Yup & React Hook Form)
- 🎨 Responsive design with RTL/LTR support
- ⚡ Toast notifications for user feedback

---

## 🛠 Tech Stack

- **Frontend:** Next , React, React Router, React Hook Form, Yup, i18next
- **State Management:** React Context + Reducer
- **Styling:** CSS (RTL/LTR supported)
- **Notifications:** React Toastify

---

## 📂 Project Structure

```bash
src/


├── components/       # Reusable UI components

├── hooks/            # Custom React hooks

├── layout/           # Layout components

├── lib/              # API services

├── pages/            # Application pages

├── translation/      # i18n setup and translation files (en.json, fa.json)

├── validations/      # Yup validation schemas

```

---

## ⚙️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/Mohm-j/warehouse-nextjs.git
   cd warehouse-nextjs
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the React app**

   ```bash
   npm run dev
   ```

4. Open the app at:  
   👉 [http://localhost:3001](http://localhost:3001)

---

## 🌍 i18n (Internationalization)

- The project supports **English** and **Persian** languages.
- Text direction changes automatically:
  - English → `ltr`
  - Persian → `rtl`

You can find translations inside:  
`src/translation/en.json` & `src/translation/fa.json`

---

## 🔒 Authentication Flow

- Login & Signup forms use **React Hook Form + Yup** for validation.
- On successful login/signup, a token is stored in **localStorage**.
- `ProtectedRoute` ensures only authenticated users can access `/dashboard`.

---

## 📦 Product Management

- Products can be **added, edited, and deleted**.
- Validation is handled using Yup (`productSchema`).

---

## ✅ Scripts

- `npm run dev` → Run the development server
- `npm run build` → Build for production
- `npm run lint` → Run ESLint checks

---

👤 Author

[GitHub Profile](https://github.com/Mohm-j)
