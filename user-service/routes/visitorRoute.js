const express = require("express");
const { addVisitor, getTotalNumberOfVisitors, getVisitorsLast6Days } = require("../controllers/visitorController");
const { authenticateToken, isAdmin } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/add-visitor",addVisitor);
router.get("/get-total-visitors",authenticateToken,isAdmin,getTotalNumberOfVisitors);
router.get("/get-chart-visitors",authenticateToken,isAdmin,getVisitorsLast6Days);

module.exports = router;
