import express from "express";

import {
  createTraffic,
  getTraffic,
  getLatestTraffic
}
from "../controllers/trafficController.js";

const router = express.Router();

router.post(
  "/",
  createTraffic
);

router.get(
  "/",
  getTraffic
);

router.get(
  "/history",
  getLatestTraffic
);

export default router;