import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./utils/db.js";

const app = express();
dotenv.config();

//
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
  origin: "http//localhost:5173",
  credentials: true,
};

app.use(cors(corsOptions));
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("hello");
});

connectDb();

app.listen(PORT, (res, req) => {
  console.log(`server running on port ${PORT}`);
});
