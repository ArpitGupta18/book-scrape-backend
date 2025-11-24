import { crawlAllPages } from "../crawlers/crawlAllPages.js";

async function testCrawlAllPages() {
	try {
		const books = await crawlAllPages();
		console.log(books);
		console.log(books.length);
	} catch (error) {
		console.error("Error in testCrawlAllPages:", error);
	}
}

testCrawlAllPages();
