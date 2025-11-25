import { Router } from "express";
import { crawlController } from "../controllers/crawl.controller.js";

const router = Router();

router.get("/page/:page", crawlController.crawlPage);

router.get("/book/:slug", crawlController.crawlDetail);

router.get("/all", crawlController.crawlAll);

export default router;
