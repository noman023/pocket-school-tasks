# 📝 Blog API

A simple **Blog API** built with **Node.js** and **Express.js** that allows users to **create** and **fetch** blog posts.

---

## 🚀 Getting Started

Follow these steps to run the server locally:

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Once started, your server will be running locally (default: `http://localhost:3000`).

---

## 📚 API Endpoints

### 1. 🧾 Get a Blog Post

**Endpoint:**

```
GET /posts/:id
```

**Description:**  
Fetch a single blog post by its unique **ID**.

**Example Request:**

```
GET /posts/1
```

**Example Response:**

```json
{
  "id": 1,
  "title": "My First Post",
  "content": "This is the content of the first post.",
  "author": "Noman"
}
```

### 2. ✍️ Create a Blog Post

**Endpoint:**

```
POST /posts
```

**Description:**  
Create a new blog post by sending JSON data in the request body.

**Request Body Example:**

```json
{
  "title": "Title",
  "content": "Any content you want",
  "author": "Your Name"
}
```

**Validation Rules:**

| Field     | Type   | Description         | Required | Minimum Length |
| --------- | ------ | ------------------- | -------- | -------------- |
| `title`   | string | Title of the post   | ✅ Yes   | 3 characters   |
| `content` | string | Content of the post | ✅ Yes   | 10 characters  |
| `author`  | string | Author name         | ✅ Yes   | —              |

**Example Response:**

```json
{
  "message": "Blog post created successfully!",
  "post": {
    "id": 2,
    "title": "sts",
    "content": "contenssrwss",
    "author": "Noman"
  }
}
```
