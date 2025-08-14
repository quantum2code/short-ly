import { config } from "dotenv";
import express from "express";
import router from "./routes/route.js";
import { connectDB } from "./db/db.js";

config("/.env");
const PORT = process.env["PORT"];
const MONGO_URL = process.env["MONGODB_URL"];

const app = express();

app.use(express.json());
app.use("/api/urls", router);

app.get("/", (req, res) => {
  res.send("hello from /");
});

connectDB(MONGO_URL)
  .then(
    app.listen(PORT, () => {
      console.log(`server is running on http://localhost:${PORT}`);
    })
  )
  .catch((e) => {
    console.log("connectDB error");
  });
