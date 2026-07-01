const schedulerService = require("../services/schedulerService");

const getSchedule = async (req, res) => {
    try {

        const schedule =
            await schedulerService.generateSchedule();

        res.status(200).json({
            success: true,
            data: schedule
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

const createSchedule = async (req, res) => {

    try {

        const {
            depotId,
            vehicleId,
            estimatedRepairHours
        } = req.body;

        const newSchedule = {
            depotId,
            vehicleId,
            estimatedRepairHours
        };

        res.status(201).json({
            success: true,
            message: "Schedule Created Successfully",
            data: newSchedule
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports = {
    getSchedule,
    createSchedule
};