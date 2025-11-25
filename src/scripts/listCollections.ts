import { chromaClient } from "../vectorstore/chroma.js";

const run = async () => {
	console.log("Fetching collections...\n");

	const collections = await chromaClient.listCollections();
	// console.log(JSON.stringify(collections, null, 2));

	for (const col of collections) {
		console.log(`• ${col.name}`);

		if (col.metadata && Object.keys(col.metadata).length > 0) {
			console.log(`   metadata: ${JSON.stringify(col.metadata)}`);
		} else {
			console.log("   metadata: {}");
		}

		// Optional: get count
		try {
			const c = await chromaClient.getCollection({ name: col.name });
			const items = await c.count();
			console.log(`   items: ${items}`);
		} catch {}

		console.log("");
	}
};

run();
