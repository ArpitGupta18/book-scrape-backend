// import { getVectorStore } from "../vectorstore/chroma.js";
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { bookEmbeddings } from "../embeddings/embedder.js";
import { CHROMA_URL } from "../config/env.js";

export const getVectorStore = async () => {
	const vectorStore = await Chroma.fromExistingCollection(bookEmbeddings, {
		collectionName: "books",
		url: CHROMA_URL,
		numDimensions: 768,
	});

	return vectorStore;
};

export const getRetriever = async (k: number = 5) => {
	const vectorStore = await getVectorStore();
	const retriever = vectorStore.asRetriever({
		k,
	});

	return retriever;
};
