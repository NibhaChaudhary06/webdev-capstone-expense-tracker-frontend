# 💰 Smart Expense Tracker

A beginner-friendly full-stack web app for tracking daily expenses,
setting category budgets, managing users, and viewing spending insights.

**Stack:** HTML5 · CSS3 · JavaScript · Python · Flask

---

## 📁 Folder Structure

```
expense-tracker/
│
├── backend/
│   ├── app.py                  ← Main Flask server (all routes)
│   ├── requirements.txt        ← Python packages
│   └── data/
│       ├── __init__.py         ← makes data/ a Python package
│       ├── expenses_db.py      ← In-memory expenses database + helpers
│       ├── budgets_db.py       ← In-memory budgets database + helpers
│       └── users_db.py         ← In-memory users database + helpers
│
└── frontend/
    ├── index.html              ← Home: shows all expenses (GET API)
    ├── add-expense.html        ← Add expense form (POST API)
    ├── budget.html             ← Budget limits + User accounts
    ├── charts.html             ← Pie & Bar charts (Chart.js)
    ├── insights.html           ← Spending insights (uses /expenses + /budgets)
    ├── contact.html            ← Contact Us page
    ├── css/
    │   └── style.css           ← All page styles (responsive)
    └── js/
        ├── main.js             ← Home page logic
        ├── add-expense.js      ← Add expense logic
        ├── budget.js           ← Budget + Users logic
        ├── charts.js           ← Chart.js drawings
        └── insights.js         ← Insights + monthly table
```

---

## 🚀 How to Run

### Step 1 — Start the Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

You will see:
```
  Expenses API → http://localhost:5000/expenses
  Budgets  API → http://localhost:5000/budgets
  Users    API → http://localhost:5000/users
```

### Step 2 — Open the Frontend

Just open `frontend/index.html` in your browser. No extra setup needed.

> ⚠️ Make sure Flask is running first — the frontend calls `http://localhost:5000`

---

## 🔌 All API Endpoints

### Expenses  `/expenses`

| Method | URL                    | What it does              |
|--------|------------------------|---------------------------|
| GET    | `/expenses`            | Get all expenses          |
| GET    | `/expenses/<id>`       | Get one expense by ID     |
| POST   | `/expenses`            | Add a new expense         |
| DELETE | `/expenses/<id>`       | Delete an expense         |

**POST body example:**
```json
{
  "title":    "Grocery Shopping",
  "amount":   850,
  "category": "Food",
  "date":     "2025-05-01",
  "note":     "Weekly groceries"
}
```

### Budgets  `/budgets`

| Method | URL        | What it does                    |
|--------|------------|---------------------------------|
| GET    | `/budgets` | Get all category budget limits  |
| POST   | `/budgets` | Set/update a category's limit   |

**POST body example:**
```json
{ "category": "Food", "limit": 3000 }
```

### Users  `/users`

| Method | URL              | What it does        |
|--------|------------------|---------------------|
| GET    | `/users`         | Get all users       |
| GET    | `/users/<id>`    | Get one user        |
| POST   | `/users`         | Register a new user |
| DELETE | `/users/<id>`    | Remove a user       |

**POST body example:**
```json
{
  "name":   "Arjun Sharma",
  "email":  "arjun@example.com",
  "joined": "2025-05-01"
}
```

---

## ✅ Features Covered

- [x] Home page with Navbar (6 links)
- [x] Expenses list via DOM manipulation (GET /expenses)
- [x] Add expense form with POST API
- [x] Frontend + Backend validation on all forms
- [x] **3 separate in-memory databases** (expenses, budgets, users)
- [x] Budget manager with progress bars (GET + POST /budgets)
- [x] User accounts page (GET + POST + DELETE /users)
- [x] Insights use BOTH /expenses and /budgets APIs
- [x] Category Pie + Bar charts (Chart.js)
- [x] Monthly breakdown table
- [x] Delete expense (bonus)
- [x] Responsive mobile design (hamburger menu)
- [x] Contact page

---

## 📦 Valid Categories

`Food` · `Travel` · `Rent` · `Shopping` · `Health` · `Education` · `Entertainment` · `Other`
