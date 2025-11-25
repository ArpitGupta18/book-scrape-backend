import { loadPage } from "../langchain/playwrightLoader.js";

export async function getTotalpages(): Promise<number> {
	return await loadPage(
		"https://books.toscrape.com/catalogue/page-1.html",
		async (page) => {
			const text = await page.$eval(".current", (e) =>
				e.textContent.trim()
			);

			const match = text?.match(/of\s+(\d+)/i);

			return match ? Number(match[1]) : 1;
		}
	);
}
