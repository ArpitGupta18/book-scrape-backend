import { loadPage } from "../langchain/playwrightLoader.js";
import { selectors } from "./selectors.js";
import { type Book } from "../types/book.types.js";

export async function crawlSinglePage(url: string): Promise<Book[]> {
	return await loadPage(url, async (page) => {
		return await page.$$eval(
			selectors.bookCard,
			(cards: any, selectors: any) =>
				cards.map((card: any) => {
					const title =
						card
							.querySelector(selectors.card.title)
							.getAttribute("title") || null;
					const price =
						card
							.querySelector(selectors.card.price)
							.textContent.trim() || null;
					const image =
						card
							.querySelector(selectors.card.image)
							.getAttribute("src") || null;
					const url =
						card
							.querySelector(selectors.card.link)
							.getAttribute("href") || null;

					const ratingClass =
						card.querySelector(selectors.card.rating).classList ||
						null;
					const rating = ratingClass
						? [...ratingClass].find((c) => c !== "star-rating")
						: null;

					return {
						title,
						price,
						rating,
						image,
						url,
						category: null,
						description: null,
						availability: null,
						productInfo: null,
					};
				}),
			selectors
		);
	});
}
