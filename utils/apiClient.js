const axios = require("axios");

const getDepots = async () => {
  return [
    {
      id: "DEPOT1",
      mechanicHoursPerDay: 40
    }
  ];
};

const getVehicles = async () => {
  return [
    {
      id: "VH001",
      estimatedRepairHours: 5
    },
    {
      id: "VH002",
      estimatedRepairHours: 8
    }
  ];
};

module.exports = {
  getDepots,
  getVehicles
};