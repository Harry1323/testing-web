<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1479oiLtKh3WkqpA4TfR1g3SXHRK-sQAQ

# Rossari - AI Assistant

An intelligent application designed to streamline the accounts receivable process for Rossari Biotech Limited. It facilitates the linking of payments to invoices for SAP customers through manual entry or AI-powered document extraction.

## 🌟 Features

*   **AI-Powered Extraction**: Upload payment advice (PDF/Image) and let Google Gemini AI extract payment and invoice details automatically.
*   **Secure Authentication**: Email-based login with OTP verification using Mailtrap.
*   **Dashboard**: View and search past submissions.
*   **Smart Form**: Auto-populates master data (Entities, Divisions, Bank Accounts) based on selections.
*   **MT940 Management**: specialized API for banking transaction data entry.

## 🏗 Tech Stack

**Frontend**
*   React 19
*   Vite
*   Tailwind CSS
*   Google GenAI SDK
*   React Router DOM

**Backend**
*   Node.js & Express
*   PostgreSQL
*   JWT Authentication
*   Basic Authentication (for MT940 API)
*   Mailtrap (Email Service)

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   PostgreSQL Database
*   Google Gemini API Key
*   Mailtrap Account (for OTP emails)

### 1. Database Setup

1.  Ensure PostgreSQL is running.
2.  Create a database (e.g., `postgres` or `rossari_db`).
3.  The backend is configured to automatically create the schema `rossari` and necessary tables/seed data upon the first run via `initDb.js`.

### 2. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Create a `.env` file in the `backend` root with the following variables:
    ```env
    PORT=5000
    
    # Database Configuration (Update with your credentials)
    # The app uses pg.Pool, you can also rely on standard PG env vars
    # See backend/db.js for hardcoded fallbacks if these aren't set
    # DB_USER=postgres
    # DB_HOST=localhost
    # DB_NAME=postgres
    # DB_PASSWORD=yourpassword
    # DB_PORT=5432

    # Authentication
    JWT_SECRET=super_secret_jwt_key_2025

    # Email Service (Mailtrap)
    MAILTRAP_TOKEN=your_mailtrap_token
    MAILTRAP_ENDPOINT=https://send.api.mailtrap.io/

    # MT940 API Credentials (Basic Auth)
    MT940_USER=admin
    MT940_PASS=admin123
    ```

4.  Start the server:
    ```bash
    npm run dev
    ```
    The server will run on `http://localhost:5000`.

### 3. Frontend Setup

1.  Navigate to the project root (if not already there):
    ```bash
    cd ..
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Create a `.env.local` file in the root directory:
    ```env
    GEMINI_API_KEY=your_google_gemini_api_key
    ```

4.  Start the frontend:
    ```bash
    npm run dev
    ```
    The application will run on `http://localhost:3000`.

---

## 📚 API Documentation

### Application API (JWT Protected)

*   `POST /api/auth/send-otp`: Request OTP for login.
*   `POST /api/auth/login`: Verify OTP and receive JWT.
*   `GET /api/forms`: Get list of submissions.
*   `POST /api/forms`: Submit new payment/invoice data.
*   `GET /api/master-data`: Fetch entities, divisions, bank accounts, etc.
*   `GET /api/customers/:code`: Lookup customer name by code.

### MT940 API (Basic Auth Protected)

Used for banking integrations. Requires `Authorization: Basic <base64(user:pass)>`.

*   `POST /api/mt940`: Add a new transaction record.
    *   **Body**:
        ```json
        {
          "bank_account_number": "1234567890",
          "value_date": "2023-10-27",
          "transaction_type": "Credit",
          "amount": 5000.00,
          "additional_description": "Payment Ref XYZ",
          "bank_ref_number": "REF123"
        }
        ```
*   `PUT /api/mt940/:id`: Update an existing record.

---

## 📂 Project Structure

```
├── backend/                 # Node.js Express Server
│   ├── controllers/         # Request logic
│   ├── middleware/          # Auth checks
│   ├── routes/              # API definitions
│   ├── utils/               # DB init, Emailer, Data Mappers
│   ├── db.js                # Database connection
│   └── server.js            # Entry point
├── components/              # React Components
│   ├── auth/                # Login & OTP components
│   ├── ui/                  # Reusable UI elements
│   ├── DashboardPage.tsx    # Main user view
│   ├── PaymentForm.tsx      # Manual entry form
│   └── UploadAdvise.tsx     # AI extraction page
├── services/                # Frontend Services (Gemini AI)
├── types.ts                 # TypeScript Definitions
├── App.tsx                  # Main React App & Routing
└── index.tsx                # Entry point
```

## 🛠 Troubleshooting

*   **Database Connection**: If `initDb` fails, check your PostgreSQL credentials in `backend/db.js` or `.env`. Ensure the `rossari` schema permissions are correct.
*   **Email Sending**: If OTPs aren't arriving, verify your Mailtrap credentials.
*   **AI Extraction**: Ensure the `GEMINI_API_KEY` is valid and has access to the Gemini Flash model.
