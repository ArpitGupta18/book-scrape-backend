import { crawlSinglePage } from "./crawlSinglePage.js";
import { crawlBookDetail } from "./crawlBookDetail.js";
import { type Book } from "../types/book.types.js";

export async function crawlAllPages(): Promise<Book[]> {
	let currentUrl = "https://books.toscrape.com/catalogue/page-1.html";
	const allBooks: Book[] = [];

	for (let i = 1; i <= 2; i++) {
		const books = await crawlSinglePage(currentUrl);

		for (let book of books) {
			if (!book.url) continue;

			const detailUrl =
				"https://books.toscrape.com/catalogue/" + book.url;

			const detail = await crawlBookDetail(detailUrl);

			Object.assign(book, detail);
		}

		allBooks.push(...books);

		currentUrl = `https://books.toscrape.com/catalogue/page-${i + 1}.html`;
	}

	return allBooks;
}
