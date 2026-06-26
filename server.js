import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import trafficRoutes
from "./routes/trafficRoutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(
  cors({
    origin: "*",
    credentials: true
  })
);

app.use(express.json());

app.get(
  "/",
  (req, res) => {

    res.send(
      "SmartFlow AI API Running"
    );

  }
);

app.use(
  "/api/traffic",
  trafficRoutes
);

const PORT =
  process.env.PORT || 5000;

app.listen(
  PORT,
  () => {

    console.log(
      `Server Running On Port ${PORT}`
    );

  }
);