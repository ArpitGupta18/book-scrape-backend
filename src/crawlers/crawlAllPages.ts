import { crawlSinglePage } from "./crawlSinglePage.js";
import { crawlBookDetail } from "./crawlBookDetail.js";
import { type Book } from "../types/book.types.js";
import pLimit from "p-limit";
import { getTotalpages } from "./getTotalPages.js";

export async function crawlAllPages(): Promise<Book[]> {
	const totalPages = await getTotalpages();

	let currentUrl = "https://books.toscrape.com/catalogue/page-1.html";
	const allBooks: Book[] = [];

	const limit = pLimit(8);
	for (let i = 1; i <= 2; i++) {
		const books = await crawlSinglePage(currentUrl);

		await Promise.all(
			books.map((book) =>
				limit(async () => {
					if (!book.url) return;

					const detailUrl =
						"https://books.toscrape.com/catalogue/" + book.url;
					try {
						const detail = await crawlBookDetail(detailUrl);
						Object.assign(book, detail);
					} catch (error) {
						console.error(
							"Error crawling detail:",
							detailUrl,
							error
						);
					}
				})
			)
		);
		// for (let book of books) {
		// 	if (!book.url) continue;

		// 	const detailUrl =
		// 		"https://books.toscrape.com/catalogue/" + book.url;

		// 	const detail = await crawlBookDetail(detailUrl);

		// 	Object.assign(book, detail);
		// }

		allBooks.push(...books);

		currentUrl = `https://books.toscrape.com/catalogue/page-${i + 1}.html`;
	}

	return allBooks;
}
