import { type Request, type Response } from "express";
import { crawlService } from "../services/crawl.service.js";

export const crawlController = {
	async crawlPage(req: Request, res: Response) {
		try {
			const page = req.params.page;
			const url = `https://books.toscrape.com/catalogue/page-${page}.html`;

			const data = await crawlService.crawlSinglePage(url);
			res.json({ page, count: data.length, data });
		} catch (err) {
			res.status(500).json({
				error: "Failed to crawl page",
				details: err,
			});
		}
	},

	async crawlDetail(req: Request, res: Response) {
		try {
			const slug = req.params.slug;
			const url = `https://books.toscrape.com/catalogue/${slug}`;

			const data = await crawlService.crawlBookDetail(url);
			res.json({ slug, data });
		} catch (err) {
			res.status(500).json({
				error: "Failed to crawl detail",
				details: err,
			});
		}
	},

	async crawlAll(req: Request, res: Response) {
		try {
			const data = await crawlService.crawlAllPages();
			res.json({ total: data.length, data });
		} catch (err) {
			res.status(500).json({
				error: "Failed to crawl entire site",
				details: err,
			});
		}
	},
};
