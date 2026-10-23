# AirBnB Backend API

RESTful API backend for the AirBnB / Wanderlust clone application built with **Node.js**, **Express**, and **MongoDB**.

---

## 🚀 Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js 5
* **Database:** MongoDB with Mongoose ODM
* **Authentication:** Passport.js (`passport-local`, `passport-local-mongoose`)
* **Session Management:** `express-session`, `connect-flash`
* **Validation:** Joi schema validation
* **File Uploads:** Multer with Cloudinary (`multer-storage-cloudinary`)

---

## 📁 Project Structure

```text
backend/
├── cloudConfig.js              # Cloudinary configuration and Multer storage setup
├── controllers/
│   ├── listingController.js    # Logic for listing operations (CRUD)
│   ├── reviewController.js     # Logic for review operations (Create, Delete)
│   └── userController.js       # Logic for auth (Register, Login, Logout)
├── middleware/
│   ├── auth.js                 # Authentication & authorization helpers
│   └── validation.js           # Joi schema validation middleware
├── middleware.js               # Centralized middleware exports
├── models/
│   ├── listing.js              # Listing Mongoose schema and cascade delete hook
│   ├── review.js               # Review Mongoose schema
│   └── user.js                 # User schema with passport-local-mongoose plugin
├── routes/
│   ├── listingRoutes.js        # Routes for listings (/api/listings)
│   ├── reviewRoutes.js         # Routes for reviews (/api/listings/:id/reviews)
│   └── userRoutes.js           # Routes for auth (/api/auth)
├── utils/
│   ├── ExpressError.js         # Custom error class with statusCode & message
│   └── wrapAsync.js            # Async wrapper for catching route handler errors
├── index.js                    # Server entry point, middleware, DB connection
├── package.json
└── schema.js                   # Joi validation schemas (listingSchema, reviewSchema)
```

---

## ⚙️ Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
# Server Configuration
PORT=3000

# Database Configuration
MONGO_URL=mongodb://127.0.0.1:27017/airbnb

# Session Secret
SESSION_SECRET=your_super_secret_session_key

# Cloudinary Credentials (For image uploads)
CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## 🛠️ Installation & Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start MongoDB:**
   Ensure MongoDB service is running locally on port `27017` or configure your MongoDB Atlas connection string in `.env`.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   The server will start at `http://localhost:3000`.

---

## 📡 API Endpoints

### 🔐 Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/signup` | Register a new user (`email`, `username`, `password`) | No |
| `POST` | `/api/auth/login` | Log in user (`username`, `password`) | No |
| `GET` | `/api/auth/logout` | Log out current session | Yes |

---

### 🏡 Listings (`/api/listings`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/listings` | Fetch all listings | No |
| `POST` | `/api/listings` | Create a new listing (supports `multipart/form-data`) | Yes |
| `GET` | `/api/listings/:id` | Get details of a single listing with populated reviews & owner | No |
| `PUT` | `/api/listings/:id` | Update an existing listing (owner only) | Yes |
| `DELETE` | `/api/listings/:id` | Delete a listing and its associated reviews (owner only) | Yes |

---

### 💬 Reviews (`/api/listings/:id/reviews`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/listings/:id/reviews` | Add a review to a listing | Yes |
| `DELETE` | `/api/listings/:id/reviews/:reviewId` | Delete a review (author only) | Yes |

---

## 🛡️ Error Handling & Validation

* **Validation:** All incoming request bodies for listings and reviews are validated using Joi schemas in `schema.js`.
* **Async Error Handling:** Route handlers are wrapped in `wrapAsync` to catch rejected promises and forward them to the global error handler.
* **Global Error Middleware:** Uncaught errors and invalid routes return structured JSON responses:
  ```json
  {
    "success": false,
    "message": "Error description"
  }
  ```
