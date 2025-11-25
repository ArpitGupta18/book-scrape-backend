import fs from "fs";
import path from "path";
import { crawlAllPages } from "../crawlers/crawlAllPages.js";

async function saveBooks() {
	try {
		console.log("Crawling all books...");

		const books = await crawlAllPages();

		const data = {
			updatedAt: new Date().toISOString(),
			books,
		};

		const filePath = path.join(
			process.cwd(),
			"src",
			"data",
			"books-1.json"
		);

		fs.writeFileSync(filePath, JSON.stringify(data, null, 4), "utf-8");

		console.log(`Saved ${books.length} books to books-1.json`);
	} catch (err) {
		console.error("Error saving books:", err);
	}
}

saveBooks();
