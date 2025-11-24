import { crawlSinglePage } from "../crawlers/crawlSinglePage.js";
import type { Book } from "../types/book.types.js";

async function testSinglePage() {
	const url = "https://books.toscrape.com/";
	const books = await crawlSinglePage(url);

	console.log("Books found:", books.length);
	console.log(books);
}

testSinglePage();
