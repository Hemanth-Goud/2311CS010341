const express = require("express");

const router = express.Router();

const {
    getSchedule,
    createSchedule
} = require("../controllers/schedulerController");

router.get("/", getSchedule);

router.post("/", createSchedule);

module.exports = router;