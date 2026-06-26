import Traffic from "../models/Traffic.js";
import trafficEngine from "../utils/trafficEngine.js";

export const createTraffic =
async (req, res) => {

  try {

    const {
      north,
      south,
      east,
      west
    } = req.body;

    const result =
      trafficEngine(
        north,
        south,
        east,
        west
      );

    const totalVehicles =
      north +
      south +
      east +
      west;

    const traffic =
      await Traffic.create({

        north,
        south,
        east,
        west,

        activeLane:
          result.activeLane,

        greenTime:
          result.greenTime,

        congestionLevel:
          result.congestionLevel,

        totalVehicles

      });

    res.status(201).json({

    north:
    traffic.north,

    south:
    traffic.south,

    east:
    traffic.east,

    west:
    traffic.west,

    activeLane:
    traffic.activeLane,

    greenTime:
    traffic.greenTime,

    congestionLevel:
    traffic.congestionLevel,

    totalVehicles:
    traffic.totalVehicles

    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }
};


export const getLatestTraffic =
async(req,res)=>{

 try{

  const traffic =
  await Traffic.find()
  .sort({
   createdAt:-1
  })
  .limit(10);

  res.json(
   traffic
  );

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }

};


export const getTraffic =
async (req, res) => {

  try {

    const traffic =
      await Traffic
      .find()
      .sort({
        createdAt: -1
      });

    res.json(
      traffic
    );

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }
};