const express = require("express");
const Joi = require("joi");

const app = express();
app.use(express.json());

const allBLogs = [];

class Blog {
  constructor(title, content, author) {
    this.id = allBLogs.length + 1; // dinamically add IDs
    this.title = title;
    this.content = content;
    this.author = author;
    this.createdAt = new Date();
  }
}

const blogSchema = Joi.object({
  title: Joi.string().min(3).required(),
  content: Joi.string().min(10).required(),
  author: Joi.string().required(),
});

// get blog by id
app.get("/posts/:id", (req, res) => {
  const { id } = req.params;

  // find blog
  const existedBlog = allBLogs.find((blog) => blog.id == id);
  if (!existedBlog) {
    return res
      .status(404)
      .json({ error: `Blog post with ID ${id} not found!` });
  }

  res.status(200).json(existedBlog);
});

// create blog
app.post("/posts", (req, res) => {
  const { title, content, author } = req.body;

  const { error } = blogSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const blog = new Blog(title, content, author);
  allBLogs.push(blog);

  res
    .status(201)
    .json({ message: "Blog post created successfully", post: blog });
});

app.listen(3000, () => {
  console.log("Server running..");
});
