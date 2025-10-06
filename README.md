# FoodApp - A Manifest-Powered Application

This is a complete food ordering application built with React and powered by Manifest. It provides a full-stack experience out-of-the-box, including user authentication, data management for restaurants and menus, and order tracking.

## Features

- **User Authentication**: Secure sign-up and login for customers and restaurant owners.
- **Restaurant Management**: Create, read, and update restaurant information.
- **Menu Management**: Owners can add and manage menu items for their restaurants via the Admin Panel.
- **Order System**: Customers can place orders (feature to be expanded), and view their order history.
- **Admin Panel**: A comprehensive, auto-generated admin interface to manage all data, including users, restaurants, menu items, and orders.
- **Health Check**: A simple status indicator shows if the frontend is successfully connected to the Manifest backend.

## Getting Started

### Prerequisites

- Node.js and npm
- A running Manifest backend instance

### Installation

1.  **Clone the repository**

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure your backend:**
    Update `src/constants.js` with your Manifest `APP_ID` and `BACKEND_URL`.

4.  **Run the application:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Using the App

- **Demo Users**:
  - **Customer**: `customer@demo.com` / `password`
  - **Restaurant Owner**: `owner@demo.com` / `password`
- **Admin Panel**:
  - Access the admin panel at `{your_backend_url}/admin`.
  - Login with `admin@manifest.build` / `admin`.