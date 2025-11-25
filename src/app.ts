import express from "express";
import crawlRoutes from "./routes/crawl.route.js";

const app = express();
app.use(express.json());

app.use("/crawl", crawlRoutes);

export default app;
