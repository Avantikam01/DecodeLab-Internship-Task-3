# 🚀 DecodeLabs - Project 3: Database Integration

**Batch 2026 | Full Stack Development**

---

## 📌 Project Overview

Connect a Node.js + Express backend with MongoDB using Mongoose ORM to store and retrieve data permanently.

**Key Skills Demonstrated:**
- ✅ Schema Design with Mongoose (Pillar 1: The Blueprint)
- ✅ MongoDB Database Connection (Pillar 2: The Bridge)
- ✅ Full CRUD + RESTful API (Pillar 3: The Action)
- ✅ Data Validation & Constraints (Pillar 4: The Shield)

---

## 🗂️ Project Structure

```
decodelabs-p3/
│
├── config/
│   └── db.js           # MongoDB connection setup
│
├── models/
│   ├── User.js         # User schema (UNIQUE, NOT NULL, CHECK)
│   └── Post.js         # Post schema (Foreign Key / ref to User)
│
├── routes/
│   ├── userRoutes.js   # Full CRUD for Users
│   └── postRoutes.js   # Full CRUD for Posts + populate()
│
├── .env                # Environment variables (MongoDB URI)
├── package.json
└── server.js           # Main entry point
```

---

## ⚙️ Setup Instructions

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure MongoDB URI in `.env`

**Option A: Local MongoDB**
```
MONGO_URI=mongodb://localhost:27017/decodelabs_p3
```

**Option B: MongoDB Atlas (Cloud — Recommended)**
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas) → Create free cluster
2. Click **Connect** → **Drivers** → Copy the connection string
3. Replace `<password>` with your actual password
```
MONGO_URI=mongodb+srv://yourUser:yourPass@cluster0.xxxxx.mongodb.net/decodelabs_p3
```

### Step 3: Run the Server
```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

Server will start at: `http://localhost:5000`

---

## 🔌 API Endpoints

### 👤 Users API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create a new user |
| GET | `/api/users` | Get all active users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### 📝 Posts API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/posts` | Create a post |
| GET | `/api/posts` | Get all posts (with author info) |
| GET | `/api/posts/:id` | Get single post |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post |

---

## 🧪 Testing with Postman / Thunder Client

### 1. Create a User
```
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "age": 22,
  "role": "student"
}
```

### 2. Get All Users
```
GET http://localhost:5000/api/users
```

### 3. Get User by ID
```
GET http://localhost:5000/api/users/<paste_user_id_here>
```

### 4. Update a User
```
PUT http://localhost:5000/api/users/<user_id>
Content-Type: application/json

{
  "name": "Rahul Kumar",
  "age": 23
}
```

### 5. Delete a User
```
DELETE http://localhost:5000/api/users/<user_id>
```

### 6. Create a Post (requires a valid user ID as author)
```
POST http://localhost:5000/api/posts
Content-Type: application/json

{
  "title": "My First Post",
  "content": "Learning database integration at DecodeLabs!",
  "author": "<paste_user_id_here>",
  "tags": ["mongodb", "nodejs", "decodelabs"]
}
```

### 7. Get All Posts (shows author name + email via populate)
```
GET http://localhost:5000/api/posts
```

---

## 🛡️ Schema Constraints (Pillar 4: The Shield)

| Constraint | Field | Description |
|------------|-------|-------------|
| `required` (NOT NULL) | name, email, title | Field cannot be empty |
| `unique` (UNIQUE) | email | No duplicate emails allowed |
| `enum` (CHECK) | role | Only 'student', 'mentor', 'admin' |
| `min/max` (CHECK) | age | Must be between 0-120 |
| `match` (CHECK) | email | Must be valid email format |

---

## 🔗 Database Relationships

```
User (1) ────────── (Many) Post
         author field in Post references User._id
         Use .populate('author') to JOIN data
```

This is the **One-to-Many** relationship shown in the DecodeLabs slides.

---

## 📚 Key Concepts Covered

| Slide Topic | Implementation |
|-------------|----------------|
| SQL vs NoSQL | Using MongoDB (NoSQL) |
| Schema Design | `models/User.js`, `models/Post.js` |
| Primary Key | MongoDB `_id` (auto-generated) |
| Foreign Key | `author: ObjectId ref: 'User'` |
| CRUD → HTTP → SQL | Full REST API in routes/ |
| ORM vs Native Driver | Using Mongoose (ORM) |
| Data Integrity | Schema validators + constraints |
| SQL Injection Prevention | Mongoose parameterized queries (safe by default) |

---

*DecodeLabs Batch 2026 — Project 3 Complete ✅*
