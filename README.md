# TrustPortal - Secure KYC Application

A robust, enterprise-grade Know Your Customer (KYC) compliance application built with a modern React frontend and a secure Spring Boot backend. 

## Features
- **User Authentication**: Secure Registration & Login flows using encrypted JSON Web Tokens (JWT).
- **Role-Based Access Control**: Differentiated experiences for Standard Users (`ROLE_USER`) and Administrators (`ROLE_ADMIN`).
- **KYC Submission Pipeline**: Users can securely submit their legal information, residential address, and identity document numbers.
- **Dynamic Status Tracking**: Users can monitor the real-time status of their verification (Pending, Approved, Rejected).
- **Admin Dashboard**: A highly protected dashboard for administrators to review KYC applications and manage statuses.
- **Responsive UI**: A modern, sleek, "glassmorphic" user interface built with React and Tailwind CSS.
- **Password Encryption**: Best-in-class BCrypt hashing for secure persistence of credentials.

## Technology Stack
- **Frontend**: React (Vite), Tailwind CSS v3, React Router DOM, Axios, Lucide React (Icons).
- **Backend**: Java 17+, Spring Boot 3.x, Spring Security (JWT), Spring Data MongoDB, Hibernate Validation.
- **Database**: MongoDB (Atlas).

---

## Getting Started

Follow these step-by-step instructions to set up the full-stack project perfectly on your local machine.

### Prerequisites
Make sure you have the following software installed:
- [Node.js](https://nodejs.org/) (v16.0 or higher)
- [Java Development Kit (JDK) 17](https://adoptium.net/) or higher
- [Maven](https://maven.apache.org/)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or a local MongoDB Server instance)

---

### Step 1: Clone the Repository
Clone the application to your local machine:
```bash
git clone https://github.com/mayurkukatkar/KYC-Portal.git
cd KYC-Portal
```

---

### Step 2: Configure the Backend

The backend is a Spring Boot application that connects to MongoDB.

#### 1. Set Up the Database Connection
Open the properties file located at: `backend/src/main/resources/application.properties`

Update the `spring.data.mongodb.uri` with your own MongoDB connection string if you wish to use a custom database. By default, it runs on port `8088`.
```properties
server.port=8088
spring.data.mongodb.uri=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/kyc_portal?retryWrites=true&w=majority
```
> **Top Tip**: If you are using MongoDB Atlas, make sure you whitelist your current IP address (or `0.0.0.0/0`) in your cluster's **Network Access** tab, otherwise the application will fail to start.

#### 2. Install Dependencies and Run
Navigate into the backend directory and run the Maven build:
```bash
cd backend
mvn clean install
```
Start the Spring Boot Server:
```bash
mvn spring-boot:run
```
The backend server should now be running cleanly on `http://localhost:8088`. 

*(Note: During the first startup, a default Admin account is automatically seeded into the database.)*

---

### Step 3: Configure the Frontend

The frontend is a fast React application powered by Vite.

#### 1. Install Node Packages
Open a **new** terminal window and navigate to the frontend directory:
```bash
cd frontend
npm install
```

#### 2. Start the Development Server
```bash
npm run dev
```
The React frontend should now be running on `http://localhost:5173`. Open this URL in your web browser.

---

### Using the Application

#### Default Admin Access
Upon starting the backend, a configuration script automatically generates an admin account so you can test the administrative functions right away.

**Admin Credentials:**
- **Username**: `admin`
- **Password**: `admin123`

You can use this account to login and access the restricted **Admin Dashboard**. From there, you can view all user KYC submissions and selectively approve or reject them.

#### Standard User Flow
1. Navigate to `http://localhost:5173/register` and create a fresh account.
2. Sign in to your new account.
3. You will be redirected to the KYC Submission page. Enter your details and submit.
4. Click "Check Status" in the navigation bar to see the progress of your application.

## Best Practices Used
- **Stateless Authorization**: Utilizing HTTP Bearer scheme via JWT ensures horizontally scalable stateless architectures.
- **Context Injection**: The backend pulls identity strictly from the validated Token Principal, meaning users cannot forge requests on behalf of other User IDs.
- **Modern Security Config**: Explicitly disabled CSRF where JWT makes it redundant, strict endpoint URL request matchers, and secure password encoders. 

---
Enjoy building and securing your portals!
