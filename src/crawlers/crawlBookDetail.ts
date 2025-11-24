import { loadPage } from "../langchain/playwrightLoader.js";
import { selectors } from "./selectors.js";

export async function crawlBookDetail(url: string) {
	return await loadPage(url, async (page, browser) => {
		const description = await page.$eval(
			selectors.details.description,
			(el) => el.textContent.trim() || null
		);
		const availability = await page.$eval(
			selectors.details.availability,
			(el) => el.textContent.trim() || null
		);
		const category = await page.$eval(
			selectors.details.category,
			(el) => el.textContent.trim() || null
		);

		const productInfo = await page.$$eval(
			selectors.details.productInfo,
			(rows) =>
				rows.reduce((obj: any, row: any) => {
					const key =
						row.querySelector("th").textContent.trim() || null;
					const value =
						row.querySelector("td").textContent.trim() || null;

					obj[key] = value;
					return obj;
				}, {})
		);
		return { description, availability, category, productInfo };
	});
}
