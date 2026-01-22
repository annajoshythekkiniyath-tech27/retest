const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/blogapp")
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

// Blog Schema & Model
const BlogModel = mongoose.model("blog", {
  title: String,
  category: String,
  image: String,
});

// ➕ ADD BLOG
app.post("/add", async (req, res) => {
  try {
    await BlogModel(req.body).save();
    res.send({ message: "Blog added successfully" });
  } catch (error) {
    res.status(500).send(error);
  }
});

// 📄 GET ALL BLOGS
app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    res.status(500).send(error);
  }
});

// ✏️ UPDATE BLOG
app.put("/update/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body);
    res.send({ message: "Blog updated successfully" });
  } catch (error) {
    res.status(500).send(error);
  }
});

// ❌ DELETE BLOG
app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.send({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).send(error);
  }
});

// Server
app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
