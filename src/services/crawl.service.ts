import { crawlSinglePage } from "../crawlers/crawlSinglePage.js";
import { crawlBookDetail } from "../crawlers/crawlBookDetail.js";
import { crawlAllPages } from "../crawlers/crawlAllPages.js";

export const crawlService = {
	async crawlSinglePage(url: string) {
		return await crawlSinglePage(url);
	},

	async crawlBookDetail(url: string) {
		return await crawlBookDetail(url);
	},

	async crawlAllPages() {
		return await crawlAllPages();
	},
};
