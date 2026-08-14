# PocketBase Personal Budget Tracker

A personal finance application that lets users log income and expenses, manage spending categories, set category budgets, and visualize financial trends. Built with Vue 3 and TypeScript, it uses PocketBase for user authentication, REST API, and persistent storage via embedded SQLite.

---

## Features

- **User Authentication** — Secure registration, login, and logout powered by PocketBase auth
- **Dashboard** — At-a-glance view of total income, total expenses, and current balance
- **Transaction Management** — Full CRUD for income and expense transactions with date, amount, category, and optional notes
- **Category Management** — Create, update, and delete spending categories with customizable names, colors, and icons
- **Budget Planning** — Set budgets per category with configurable periods (weekly, monthly, yearly) and date ranges
- **CSV Export** — Download all transactions as a CSV file for external analysis or record-keeping
- **Protected Routes** — Route guards ensure authenticated access to core app pages
- **Input Validation** — Zod schemas validate all user inputs on the client side
- **Structured Logging** — Debug, info, warn, and error logs via a centralized logger utility

---

## Prerequisites

Before running this project in production, you will need:

- **Email/SMS Service** — PocketBase uses an email service for account verification, password resets, and other email notifications.
  - Sign up for an email delivery service (e.g., [SendGrid](https://sendgrid.com/), [Mailgun](https://www.mailgun.com/), or [Postmark](https://postmarkapp.com/)).
  - Set the API key in your `.env` file.
  - **Development alternative:** The project is configured to use a console/file-based email stub during development, so no external service is required for local testing.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend Framework | Vue 3 (Composition API) |
| Language | TypeScript |
| State Management | Pinia |
| Routing | Vue Router 5 |
| Backend / BaaS | PocketBase |
| Database | SQLite (embedded via PocketBase) |
| Validation | Zod |
| HTTP Client | Axios |

---

## Project Structure

```
├── src/
│   ├── lib/
│   │   ├── errors.ts          # Custom error classes (AppError, UnauthorizedError, etc.)
│   │   ├── logger.ts          # Centralized logging utility
│   │   ├── pocketbase.ts      # PocketBase client initialization
│   │   ├── transactionCollection.ts  # Ensures the transactions collection exists
│   │   └── validation.ts      # Zod schemas for forms
│   ├── services/
│   │   ├── authService.ts     # Authentication operations (register, login, logout)
│   │   └── transactionService.ts # Transaction data fetching and creation
│   ├── stores/
│   │   ├── auth.ts            # Pinia store for auth state
│   │   ├── categories.ts      # Pinia store for category CRUD
│   │   ├── budgets.ts         # Pinia store for budget CRUD
│   │   └── transactions.ts    # Pinia store for transaction CRUD + computed totals
│   ├── types/
│   │   ├── index.ts           # Barrel export for all types
│   │   ├── user.ts            # User, AuthResponse, LoginCredentials, RegisterCredentials
│   │   ├── category.ts        # Category, CategoryCreate, CategoryUpdate
│   │   ├── budget.ts          # Budget, BudgetPeriod, BudgetCreate, BudgetUpdate
│   │   └── transaction.ts     # Transaction, TransactionType, TransactionCreate, TransactionUpdate
│   ├── utils/
│   │   └── csv.ts             # CSV export utility for transactions
│   ├── router/
│   │   └── index.ts           # Vue Router configuration with auth guards
│   ├── views/
│   │   ├── HomeView.vue       # Dashboard (balance, income, expenses)
│   │   ├── LoginView.vue      # Login form
│   │   ├── RegisterView.vue   # Registration form
│   │   ├── TransactionsView.vue # Transaction list and creation
│   │   ├── CategoriesView.vue # Category management
│   │   ├── BudgetsView.vue    # Budget management
│   │   └── LogoutView.vue     # Logout handler
│   ├── App.vue                # Root component
│   └── main.ts                # Application entry point
├── .env.example               # Environment variable template
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd pocketbase-personal-budget-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# PocketBase server URL (default: http://127.0.0.1:8090)
VITE_POCKETBASE_URL=http://127.0.0.1:8090

# Email service API key (required for production email delivery)
EMAIL_SERVICE_API_KEY=your-email-service-api-key
```

### 4. Start PocketBase

Download and run PocketBase:

```bash
# macOS (Homebrew)
brew install pocketbase
pocketbase serve

# Or download the binary directly from https://pocketbase.io/docs/
```

PocketBase will start on `http://127.0.0.1:8090` by default.

### 5. Create PocketBase collections

The app expects the following collections in PocketBase. You can create them via the PocketBase Admin UI (`http://127.0.0.1:8090/_/`) or via the PocketBase CLI.

**`users` collection** (built-in — usually created automatically):

| Field | Type | Notes |
|-------|------|-------|
| email | email | Required, unique |
| password | password | Required |
| name | text | Optional |

**`categories` collection:**

| Field | Type | Notes |
|-------|------|-------|
| name | text | Required |
| color | text | Required |
| icon | text | Optional |
| userId | relation → users | Required |

**`budgets` collection:**

| Field | Type | Notes |
|-------|------|-------|
| categoryId | relation → categories | Required |
| amount | number | Required |
| period | select | Options: `weekly`, `monthly`, `yearly` |
| startDate | date | Required |
| endDate | date | Required |
| userId | relation → users | Required |

**`transactions` collection:**

| Field | Type | Notes |
|-------|------|-------|
| type | select | Options: `income`, `expense` |
| amount | number | Required |
| category | text | Required |
| date | date | Required |
| note | text | Optional |
| userId | relation → users | Required |

> **Tip:** The `transactionCollection.ts` utility will auto-create the `transactions` collection on first run if it does not exist.

### 6. Run the development server

```bash
npm run dev
```

Open your browser to `http://localhost:5173`.

---

## Usage

### Register an account

Navigate to `/register` and enter your email, password, and optional name.

### Log in

Navigate to `/login` and enter your credentials.

### Manage categories

Go to **Categories** to create spending categories (e.g., "Groceries", "Rent", "Salary"). Each category has a name, a color for visual identification, and an optional icon.

### Set budgets

Go to **Budgets** to set spending limits per category. Choose a period (weekly, monthly, or yearly) and define the start and end dates.

### Log transactions

Go to **Transactions** to add income or expense entries. Each transaction requires a type, amount, category, and date. You can optionally add a note.

### View dashboard

The **Dashboard** (home page) shows your total income, total expenses, and current balance computed from all your transactions.

### Export data

From the Transactions view, export your transaction history as a CSV file for use in spreadsheets or other tools.

---

## API Documentation

The app communicates with PocketBase via its REST API. Below are the key endpoints used.

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/collections/users/auth-with-password` | Log in with email and password |
| POST | `/api/collections/users` | Register a new user |
| POST | `/api/collections/users/auth-refresh` | Refresh the auth token |
| POST | `/api/collections/users/logout` | Log out |

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/collections/categories/records` | List all categories |
| POST | `/api/collections/categories/records` | Create a category |
| PATCH | `/api/collections/categories/records/{id}` | Update a category |
| DELETE | `/api/collections/categories/records/{id}` | Delete a category |

### Budgets

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/collections/budgets/records` | List all budgets |
| POST | `/api/collections/budgets/records` | Create a budget |
| PATCH | `/api/collections/budgets/records/{id}` | Update a budget |
| DELETE | `/api/collections/budgets/records/{id}` | Delete a budget |

### Transactions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/collections/transactions/records` | List all transactions (sorted by date descending) |
| POST | `/api/collections/transactions/records` | Create a transaction |
| PATCH | `/api/collections/transactions/records/{id}` | Update a transaction |
| DELETE | `/api/collections/transactions/records/{id}` | Delete a transaction |

> All authenticated endpoints require a valid PocketBase auth token in the `Authorization: Bearer <token>` header.

---

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
