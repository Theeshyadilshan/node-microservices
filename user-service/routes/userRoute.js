const express = require("express");
const { googleAuth, googleAuthCallback, setUserCookie, getCurrentUser, logout, getTotalNumberOfUsers } = require("../controllers/userController");
const {  authenticateToken, isAdmin } = require("../middlewares/authMiddleware");
const router = express.Router();

router.get("/google",googleAuth);
router.get("/google/callback",googleAuthCallback,setUserCookie);
router.get("/get-auth-user",authenticateToken,getCurrentUser);
router.get("/logout",logout);
router.get("/total-users",authenticateToken,isAdmin,getTotalNumberOfUsers);

module.exports = router;
