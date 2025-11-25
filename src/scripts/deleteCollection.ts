import { chromaClient } from "../vectorstore/chroma.js";
import { CHROMA_URL, COLLECTION_NAME } from "../config/env.js";

const run = async () => {
	try {
		await chromaClient.deleteCollection({
			name: COLLECTION_NAME,
		});
		console.log("🗑️ Deleted old conversation_memory collection");
	} catch (err) {
		console.log("Collection does not exist or already deleted.");
	}
};

run();
