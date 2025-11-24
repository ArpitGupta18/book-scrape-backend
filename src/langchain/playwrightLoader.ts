import {
	PlaywrightWebBaseLoader,
	type Page,
	type Browser,
} from "@langchain/community/document_loaders/web/playwright";

export async function loadPage(
	url: string,
	evaluateFn: (page: Page, browser: Browser) => Promise<any>
) {
	const loader = new PlaywrightWebBaseLoader(url, {
		launchOptions: { headless: true },
		gotoOptions: { waitUntil: "networkidle" },

		async evaluate(page, browser) {
			const result = await evaluateFn(page, browser);
			browser.close();
			return JSON.stringify(result);
		},
	});

	const docs = await loader.load();
	return JSON.parse(docs[0]!.pageContent);
}
