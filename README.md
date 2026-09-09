# GODVALLEY 🛍️

A full-stack e-commerce web application designed to provide users with a simple and intuitive online shopping experience.

## 🌐 Live Demo

**[Visit GODVALLEY](https://splendorous-quokka-dfa54d.netlify.app/)**

> The live demo represents the deployed frontend. Some backend-dependent functionality may not currently be available.

## 📌 Overview

GODVALLEY is a full-stack e-commerce platform developed with a separate frontend and backend architecture.

The application provides a complete shopping workflow, including product browsing, user authentication, cart management, checkout, order processing, and administrative functionality.

The project was built to demonstrate practical implementation of frontend development, backend APIs, database integration, authentication, and deployment.

## ✨ Features

### 👤 User Features

* User registration and login
* Product browsing
* Product selection and purchasing
* Shopping cart functionality
* Checkout workflow
* Order processing
* Order-related data management

### 🔐 Admin Features

* Dedicated admin interface
* Product management
* Order management
* Access to user/order information
* Administrative control over the e-commerce workflow

### 🛒 E-Commerce Workflow

```text
Browse Products
      ↓
Select Product
      ↓
Add to Cart
      ↓
Checkout
      ↓
Order Processing
      ↓
Order Confirmation
```

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* Responsive web interface

### Backend

* Node.js
* Express.js
* REST API architecture

### Database

* MongoDB
* MongoDB data models

### Deployment

* Netlify — Frontend
* Render — Backend

### Version Control

* Git
* GitHub

## 🏗️ Project Structure

```text
GODVALLEY/
│
├── back_end/
│   ├── models/
│   ├── package.json
│   └── server.js
│
├── front_end/
│   ├── images/
│   ├── admin.html
│   ├── checkout.html
│   ├── index.html
│   ├── login.html
│   ├── success.html
│   ├── script.js
│   ├── style.css
│   └── ...
│
├── .gitignore
└── README.md
```

## 🔄 Application Architecture

```text
                    ┌─────────────────┐
                    │     User        │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    Frontend     │
                    │ HTML/CSS/JS     │
                    └────────┬────────┘
                             │
                         REST APIs
                             │
                             ▼
                    ┌─────────────────┐
                    │     Backend     │
                    │ Node.js/Express │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    MongoDB      │
                    │     Database    │
                    └─────────────────┘
```

## 🚀 Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/poojith007/GODVALLEY.git
cd GODVALLEY
```

### 2. Install backend dependencies

```bash
cd back_end
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `back_end` directory and provide the environment variables required by the backend.

> The `.env` file is intentionally excluded from version control through `.gitignore`.

### 4. Start the backend

```bash
node server.js
```

### 5. Run the frontend

Open the frontend entry page:

```text
front_end/index.html
```

Alternatively, serve the frontend through a local development server such as the VS Code Live Server extension.

## 🔒 Environment Variables

Sensitive configuration such as database credentials and other private configuration values should be stored in environment variables rather than committed to the repository.

Example:

```env
DATABASE_URL=your_database_connection_string
PORT=your_port
```

**Never commit real credentials, API keys, passwords, or database connection strings to GitHub.**

## 📚 What This Project Demonstrates

GODVALLEY demonstrates practical experience with:

* Full-stack web application development
* Frontend and backend separation
* REST API development
* CRUD-based application workflows
* MongoDB database integration
* User authentication
* E-commerce workflows
* Administrative interfaces
* Environment-based configuration
* Git and GitHub version control
* Web application deployment

## 🔮 Future Improvements

Potential improvements for a future version include:

* Online payment gateway integration
* Improved authentication and authorization
* Product search and filtering
* Enhanced admin dashboard
* Improved responsive design
* Order tracking
* Image optimization and cloud storage
* Automated testing
* Production-grade error handling and monitoring

## 👨‍💻 Author

**Poojith**

GitHub:
https://github.com/poojith007

## 📄 License

This project was developed as a personal/academic project for learning and portfolio purposes.
