const jwt = require('jsonwebtoken');
const passport = require("passport");
const User = require("../models/userModel");
const {  sendToExchange } = require('../event_bus/producer');
const GoogleStrategy = require("passport-google-oauth20").Strategy;

passport.serializeUser((user,done)=>{
  done(null, user);
})
passport.deserializeUser((user,done)=>{
  done(null, user);
})

passport.use(
  new GoogleStrategy(
    {
      clientID: '36771771013-b56pcvi2r2n8oe8au4o5ttptkm68g3tt.apps.googleusercontent.com',
      clientSecret: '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',
      callbackURL: "/user-service/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, done) {
      return done(null,profile)
    }
  )
);

exports.googleAuth = passport.authenticate("google", { scope: ["profile","email"] });
  

exports.googleAuthCallback = passport.authenticate("google", { failureRedirect: "/" })

exports.setUserCookie=async (req, res) => {
  // Set the cookie with the user's profile information
  let user = await User.findOne({ googleId: req.user.id });
  if (!user) {
    const newUser = new User({
      googleId: req.user.id,
      name: req.user.displayName,
      image: req.user.photos[0].value,
      email: req.user.emails[0].value,
    });
    user = await newUser.save();
    sendToExchange('add-user',user)
  }
  const secret = process.env.JWT_SECRET; // Use an environment variable for this in a real application
  const options = {
    expiresIn: '1h', // Token expiration time
  };
  const payload={
    _id:user._id,
    email:user.email,
    isAdmin:user.isAdmin
  }

  const jwtToken= jwt.sign(payload, secret, options);
  
  res.cookie('auth', jwtToken, { httpOnly: true });
  // Redirect to the home page
  res.redirect('/');
}

exports.getCurrentUser=async(req,res)=>{
  const userId=req.JWTUser._id
  const user = await User.findById(userId);
  res.status(200).json({user,isAuthenticated:true})
}

exports.logout= (req, res) => {
  res.cookie('auth', '', { httpOnly: true, expires: new Date(0) });
  res.redirect('/');
};

exports.getTotalNumberOfUsers = async (req,res) => {
  try {
    const totalUsers = await User.countDocuments();
    return res.status(200).json({ totalUsers:totalUsers});
  } catch (error) {
    return res.status(500).json({ totalUsers:0});
  }
};
