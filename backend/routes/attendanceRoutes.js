const router = require("express").Router();
const c = require("../controllers/attendanceController");

router.post("/", c.mark);
router.get("/summary", c.summary);
router.get("/today-summary", c.todaySummary);
router.get("/present-count", c.presentCountByEmployee);
router.get("/:empId", c.byEmployee);


module.exports = router;
