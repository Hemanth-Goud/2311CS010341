function optimizeRepairs(vehicles, availableHours) {

    let selectedVehicles = [];
    let totalHours = 0;

    for (let vehicle of vehicles) {

        if (
            totalHours + vehicle.estimatedRepairHours <=
            availableHours
        ) {

            selectedVehicles.push(vehicle);
            totalHours += vehicle.estimatedRepairHours;
        }
    }

    return {
        selectedVehicles,
        totalHours
    };
}

module.exports = {
    optimizeRepairs
};