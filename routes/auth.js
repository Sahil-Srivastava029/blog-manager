const express = require('express');
const passport = require('passport');
const User = require('../models/User');
const router = express.Router();


router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register', async (req, res) => {
  const { email, location } = req.body;
  try {
    const user = new User({ email, address: { location } });
    await user.save();
    res.redirect('/login');
  } catch (err) {
    res.redirect('/register');
  }
});


router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', passport.authenticate('local', {
  successRedirect: '/blogs',
  failureRedirect: '/login'
}));


router.get('/logout', (req, res) => {
  req.logout();
  res.redirect('/login');
});

module.exports = router;