import express from "express";
import eventRoutes from "./routes/event.routes.js";

const app = express();

app.use(express.json());
app.use("/api", eventRoutes);

app.get("/", (req, res) => {
  res.send("Event Registration API is running");
});

export default app;
