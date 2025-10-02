# 📊 Smart Retail Analytics Dashboard

This repository contains the full-stack solution for the **Smart Retail Analytics Dashboard**, designed to provide real-time, actionable insights into retail operations.

---

### 💡 Project Goal

The primary goal is to centralize sales, inventory, and customer data, delivering a comprehensive view of retail performance through dynamic visualizations. The system is built with scalability and security in mind, allowing for future growth and advanced data analysis.

---

### 🚀 Key Features

* **Real-time Data Tracking:** Monitor sales transactions and inventory changes instantly.
* **Data Visualization:** Dynamic charts and graphs for clear performance tracking and trend analysis (Planned for React Frontend).
* **Secure Access:** Implemented role-based authentication (Planned).
* **API Integration:** Backend designed to support both REST and GraphQL endpoints.

---

### 🛠️ Tech Stack

| Component | Technology | Description | Status | 
| :--- | :--- | :--- | :--- |
| **Backend API** | Node.js, Express.js | Core server logic, routing, and database interaction. | **✅ Complete** |
| **Database** | MySQL | Primary database for structured data (Sales & Inventory). | **✅ Integrated** |
| **Configuration** | `dotenv` | Secure environment variable management. | **✅ Complete** |
| **Frontend UI** | React.js | Dynamic single-page dashboard interface. | 🚧 Pending |
| **Deployment** | AWS, Vercel | Cloud hosting and deployment pipeline (Planned). | 🚧 Pending |

---

### 🏁 Getting Started for Developers

The project is structured as a monorepo containing two main folders: `retail-api` (Backend) and `retail-client` (Frontend).

#### Prerequisites

You must have the following installed locally:

* Node.js (LTS version)
* MySQL Server (Running locally or accessible)
* Git

#### 1. Backend Setup (`retail-api`)

The backend is running on `http://localhost:5000` and handles all data requests.

1.  **Navigate to the API directory:**

    ```bash
    cd retail-api
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Setup Environment Variables:**
    Create a file named **`.env`** in the `retail-api/` directory and add your credentials. (This file is ignored by Git).

    ```env
    # .env content
    PORT=5000
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
    DB_DATABASE=retail_db
    JWT_SECRET=A_VERY_LONG_RANDOM_STRING
    ```

4.  **Database Schema:**
    Ensure your local MySQL server is running and the `retail_db` database is created. Then, run the SQL script to create the necessary tables (`products` and `sales`).

5.  **Run the Server:**

    ```bash
    npm start
    ```

    Test the main data endpoint at `http://localhost:5000/api/data/summary`.

#### 2. Frontend Setup (`retail-client`)

*(To be implemented in the next session)*

1.  **Navigate to the client directory:**

    ```bash
    cd retail-client
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the client:**

    ```bash
    npm run dev # Or npm start, depending on the toolchain
    ```
