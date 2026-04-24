# 📝 Notes Management REST API

![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

A robust, production-ready REST API for managing notes. Built from scratch with Node.js, Express, and MongoDB (Mongoose), featuring a strict MVC architecture.

This API goes beyond basic CRUD operations by implementing advanced data querying techniques including pagination, sorting, and dynamic filtering using both route and query parameters.

**🚀 Live Deployment:** [https://routing-query.onrender.com/](https://routing-query.onrender.com/)
**📖 Postman Documentation:** [View API Docs](https://documenter.getpostman.com/view/50840953/2sBXqGq1wC)

---

## ✨ Key Features

- **Complete CRUD Operations:** Create, Read, Update, and Delete notes individually or in bulk.
- **Advanced Filtering:** Filter notes dynamically by category, pinned status, or custom date ranges.
- **Pagination:** Retrieve results in manageable chunks using `page` and `limit` query parameters.
- **Sorting:** Sort retrieved notes dynamically based on timestamps, titles, or categories in ascending or descending order.
- **Strict Validation:** Mongoose schema validations ensure data integrity (e.g., proper ObjectId validation, required fields, allowed enum values).
- **Standardized Responses:** Every API response follows a consistent and predictable JSON format.

---

## 🛠️ Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Atlas)
- **ODM:** Mongoose
- **Configuration:** Dotenv

---

## 📂 Folder Structure

```text
notes-app/
│
├── src/
│   ├── config/
│   │   └── db.js               # Database connection logic
│   ├── models/
│   │   └── note.model.js       # Mongoose schema definitions
│   ├── controllers/
│   │   └── note.controller.js  # Request handlers and business logic
│   ├── routes/
│   │   └── note.routes.js      # Express router definitions
│   ├── app.js                  # Express app setup and middleware
│   └── index.js                # Server entry point
│
├── .env                        # Environment variables (not tracked)
├── .env.example                # Template for environment variables
├── .gitignore                  # Ignored files and directories
└── package.json                # Project metadata and dependencies
```

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### 1. Prerequisites
- Node.js (v14 or higher)
- MongoDB Connection URI (Local or Atlas)

### 2. Installation
Clone the repository and navigate into the project directory:
```bash
git clone https://github.com/daksh006v/routing-query.git
cd routing-query
```

Install the required dependencies:
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory based on the provided `.env.example`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

### 4. Running the Server
Start the development server (uses `nodemon` for hot-reloading):
```bash
npm run dev
```

The server will start on `http://localhost:5000`.

---

## 📚 API Endpoints Documentation

All endpoints follow the base URL: `/api/notes`

### CRUD Operations
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/` | Create a single note |
| `POST` | `/bulk` | Create multiple notes at once |
| `GET` | `/` | Retrieve all notes |
| `GET` | `/:id` | Retrieve a specific note by ID |
| `PUT` | `/:id` | Fully replace a note by ID |
| `PATCH` | `/:id` | Partially update a note by ID |
| `DELETE` | `/:id` | Delete a single note by ID |
| `DELETE` | `/bulk` | Delete multiple notes using an array of IDs |

### Route Parameters
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/category/:category` | Get all notes belonging to a specific category |
| `GET` | `/status/:isPinned` | Get notes based on their pinned status (`true`/`false`) |
| `GET` | `/:id/summary` | Get a summarized view of a note (excluding content) |

### Query Parameters (Filtering)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/filter` | General filter (supports `?category=` and `?isPinned=`) |
| `GET` | `/filter/pinned` | Fetch pinned notes (supports narrowing with `?category=`) |
| `GET` | `/filter/category` | Filter strictly by category using query param (`?name=`) |
| `GET` | `/filter/date-range` | Filter notes between two dates (`?from=&to=`) |

### Pagination & Sorting
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/paginate` | Paginate all notes (`?page=1&limit=10`) |
| `GET` | `/paginate/category/:category`| Paginate notes within a specific category |
| `GET` | `/sort` | Sort notes (`?sortBy=createdAt&order=desc`) |
| `GET` | `/sort/pinned` | Sort pinned notes only |

---

## 📦 Standard Response Format
All successful responses from the API conform to the following structure:
```json
{
  "success": true,
  "message": "Descriptive success message",
  "data": { ... } // Or an array []
}
```
*List endpoints include a `count` field. Paginated endpoints include a `pagination` object.*

---

## 👨‍💻 Development & Commits
This project was developed incrementally. Every single API endpoint was implemented, thoroughly verified, and committed individually to maintain a clean, readable, and professional Git history.
