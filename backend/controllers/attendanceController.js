const Attendance = require("../models/Attendance");


/* =========================
   MARK ATTENDANCE
========================= */
exports.mark = async (req, res) => {
  try {
    const { employeeId, date, status } = req.body;

    if (!employeeId || !date || !status) {
      return res.status(400).json({
        message: "employeeId, date and status are required"
      });
    }

    // block future date
    const today = new Date();
    today.setHours(23,59,59,999);

    if (new Date(date) > today) {
      return res.status(400).json({
        message: "Future attendance cannot be marked"
      });
    }

    // normalize date
    const d = new Date(date);
    d.setHours(0,0,0,0);

    /* ✅ PRE-CHECK DUPLICATE */
    const exists = await Attendance.findOne({
      employeeId,
      date: d
    });

    if (exists) {
      return res.status(400).json({
        message: "Attendance already marked for this employee on this date"
      });
    }

    const record = await Attendance.create({
      employeeId,
      date: d,
      status
    });

    res.status(201).json(record);

  } catch (e) {

    if (e.code === 11000) {
      return res.status(400).json({
        message: "Attendance already marked for this employee on this date"
      });
    }

    res.status(400).json({ message: e.message });
  }
};



/* =========================
   GET BY EMPLOYEE
   optional ?date=YYYY-MM-DD
========================= */
exports.byEmployee = async (req, res) => {
  try {
    const { date } = req.query;

    const filter = {
      employeeId: req.params.empId
    };

    if (date) {
      const d = new Date(date);

      filter.date = {
        $gte: new Date(d.setHours(0, 0, 0, 0)),
        $lte: new Date(d.setHours(23, 59, 59, 999))
      };
    }

    const data = await Attendance
      .find(filter)
      .sort({ date: -1 });

    res.json(data);

  } catch (e) {
    res.status(500).json({
      message: "Failed to fetch attendance"
    });
  }
};


/* =========================
   OVERALL SUMMARY
   Present vs Absent totals
========================= */
exports.summary = async (req, res) => {
  try {
    const result = await Attendance.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    res.json(result);

  } catch (e) {
    res.status(500).json({
      message: "Summary failed"
    });
  }
};


/* =========================
   TODAY SUMMARY (Dashboard)
========================= */
exports.todaySummary = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const result = await Attendance.aggregate([
      {
        $match: {
          date: { $gte: start, $lte: end }
        }
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    res.json(result);

  } catch (e) {
    res.status(500).json({
      message: "Today summary failed"
    });
  }
};

exports.presentCountByEmployee = async (req, res) => {
  const data = await Attendance.aggregate([
    { $match: { status: "Present" } },
    {
      $group: {
        _id: "$employeeId",
        count: { $sum: 1 }
      }
    }
  ]);

  res.json(data);
};

