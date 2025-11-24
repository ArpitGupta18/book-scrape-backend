import { crawlBookDetail } from "../crawlers/crawlBookDetail.js";

async function testBookDetail() {
	try {
		const url =
			"https://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html";

		const details = await crawlBookDetail(url);
		console.log(details);
	} catch (error) {
		console.error("❌ Error in testBookDetail:", error);
	}
}

testBookDetail();
