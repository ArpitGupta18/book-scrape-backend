import { loadPage } from "../langchain/playwrightLoader.js";
import { selectors } from "./selectors.js";

export async function crawlBookDetail(url: string) {
	return await loadPage(url, async (page, browser) => {
		let description = null;
		const descEl = await page.$(selectors.details.description);

		if (descEl) {
			description = await descEl.evaluate((el: any) =>
				el.textContent?.trim()
			);
		}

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
