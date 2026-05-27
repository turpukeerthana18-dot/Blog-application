const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const Blog = require("./models/Blog");

const app = express();

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/blogApp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// App Configuration
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

// Redirect Root
app.get("/", (req, res) => {
    res.redirect("/blogs");
});


// =====================================
// RESTFUL ROUTES
// =====================================


// INDEX ROUTE
// Show all blogs
app.get("/blogs", async (req, res) => {
    const blogs = await Blog.find();
    res.render("index", { blogs });
});


// NEW ROUTE
// Form to create new blog
app.get("/blogs/new", (req, res) => {
    res.render("new");
});


// CREATE ROUTE
// Add new blog to DB
app.post("/blogs", async (req, res) => {

    const newBlog = new Blog({
        title: req.body.title,
        image: req.body.image,
        content: req.body.content
    });

    await newBlog.save();

    res.redirect("/blogs");
});


// SHOW ROUTE
// Show one specific blog
app.get("/blogs/:id", async (req, res) => {

    const blog = await Blog.findById(req.params.id);

    res.render("show", { blog });
});


// EDIT ROUTE
// Form to edit blog
app.get("/blogs/:id/edit", async (req, res) => {

    const blog = await Blog.findById(req.params.id);

    res.render("edit", { blog });
});


// UPDATE ROUTE
// Update blog in DB
app.put("/blogs/:id", async (req, res) => {

    await Blog.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        image: req.body.image,
        content: req.body.content
    });

    res.redirect(`/blogs/${req.params.id}`);
});


// DELETE ROUTE
// Delete blog from DB
app.delete("/blogs/:id", async (req, res) => {

    await Blog.findByIdAndDelete(req.params.id);

    res.redirect("/blogs");
});


// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});