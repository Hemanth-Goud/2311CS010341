const apiClient = require("../utils/apiClient");
const knapsackService = require("./knapsackService");

const generateSchedule = async () => {

    const depots = await apiClient.getDepots();

    const vehicles = await apiClient.getVehicles();

    const schedules = [];

    for (const depot of depots) {

        const result =
            knapsackService.optimizeRepairs(
                vehicles,
                depot.mechanicHoursPerDay
            );

        schedules.push({
            depotId: depot.id,
            assignedVehicles:
                result.selectedVehicles,
            totalHours:
                result.totalHours
        });
    }

    return schedules;
};

module.exports = {
    generateSchedule
};