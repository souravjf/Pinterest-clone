var express = require('express');
var router = express.Router();
const userModel = require('./users');
const postModel = require('./post');
const passport = require('passport');
const localStrategy = require('passport-local');
const upload = require('./multer');

// Configure Passport to use the local strategy with our user model
passport.use(new localStrategy(userModel.authenticate()));

// Render Login Page
router.get('/', function(req, res, next) {
  res.render('index', { nav: false });
});

// Render Register Page
router.get('/register', function(req, res, next) {
  res.render('register', { nav: false });
});

// User Profile Route (Protected)
router.get('/profile', isLoggedIn, async function(req, res, next) {
  // Find logged-in user and populate their posts array with actual post data
  const user = await userModel
        .findOne({ username: req.session.passport.user })
        .populate("posts");
  res.render('profile', { user, nav: true });
});

// Show User's Posts (Protected)
router.get('/show/posts', isLoggedIn, async function(req, res, next) {
  const user = await userModel
        .findOne({ username: req.session.passport.user })
        .populate("posts");
  res.render('show', { user, nav: true });
});

// Global Feed showing posts from all users (Protected)
router.get('/feed', isLoggedIn, async function(req, res, next) {
  const user = await userModel.findOne({ username: req.session.passport.user });
  // Find all posts and populate the user details for each post
  const posts = await postModel.find().populate("user");
  res.render('feed', { user, posts, nav: true });
});

// Render Add Post Page (Protected)
router.get('/add', isLoggedIn, async function(req, res, next) {
  const user = await userModel.findOne({ username: req.session.passport.user });
  res.render('add', { user, nav: true });
});

// Create a New Post (Protected)
router.post('/createpost', isLoggedIn, upload.single('postimage'), async function(req, res, next) {
  const user = await userModel.findOne({ username: req.session.passport.user });
  
  const post = await postModel.create({
    user: user._id,
    title: req.body.title,
    description: req.body.description,
    image: req.file.filename
  });

  // Link the newly created post to the user's document
  user.posts.push(post._id);
  await user.save();
  res.redirect('/profile');
});

// File Upload for Profile Picture (Protected)
router.post('/fileupload', isLoggedIn, upload.single('image'), async function(req, res, next) {
  const user = await userModel.findOne({ username: req.session.passport.user });
  user.profileImage = req.file.filename;
  await user.save();
  res.redirect('/profile');
});

// Handle User Registration
router.post('/register', function(req, res, next) {
  const data = new userModel({
    username: req.body.username,
    name: req.body.fullname,
    email: req.body.email,
    contact: req.body.contact
  });

  userModel.register(data, req.body.password)
  .then(function() {
    passport.authenticate("local")(req, res, function() {
      res.redirect('/profile');
    })
  })
});

// Handle User Login
router.post('/login', passport.authenticate("local", {
  failureRedirect: "/",
  successRedirect: "/profile"
}), function(req, res, next) {});

// Handle User Logout
router.get('/logout', function(req, res, next){
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

// Middleware to check if user is logged in
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/');
}

module.exports = router;