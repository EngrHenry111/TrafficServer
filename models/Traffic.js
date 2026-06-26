import mongoose from "mongoose";

const trafficSchema = new mongoose.Schema(
  {

    north: {
      type: Number,
      required: true
    },

    south: {
      type: Number,
      required: true
    },

    east: {
      type: Number,
      required: true
    },

    west: {
      type: Number,
      required: true
    },

    activeLane: {
      type: String
    },

    greenTime: {
      type: Number
    },

    congestionLevel: {
      type: String
    },

    totalVehicles: {
      type: Number
    }

  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Traffic",
  trafficSchema
);