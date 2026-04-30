const express = require('express');
const Blog = require('../models/Blog');
const router = express.Router();


function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
}


router.get('/', isAuthenticated, async (req, res) => {
  const blogs = await Blog.find({});
  res.render('blogs/index', { blogs, user: req.user });
});


router.get('/new', isAuthenticated, (req, res) => {
  res.render('blogs/new', { user: req.user });
});


router.post('/', isAuthenticated, async (req, res) => {
  const { blogContent } = req.body;
  const blog = new Blog({
    blogContent,
    author: req.user.email // Use email as author
  });
  await blog.save();
  res.redirect('/blogs');
});


router.get('/:id/edit', isAuthenticated, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog.author !== req.user.email) {
    return res.redirect('/blogs');
  }
  res.render('blogs/edit', { blog, user: req.user });
});


router.put('/:id', isAuthenticated, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog.author !== req.user.email) {
    return res.redirect('/blogs');
  }
  blog.blogContent = req.body.blogContent;
  await blog.save();
  res.redirect('/blogs');
});

module.exports = router;