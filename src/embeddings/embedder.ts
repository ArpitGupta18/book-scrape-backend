import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Document } from "@langchain/core/documents";
import { EMBEDDING_NAME, GOOGLE_API_KEY } from "../config/env.js";

export const bookEmbeddings = new GoogleGenerativeAIEmbeddings({
	apiKey: GOOGLE_API_KEY,
	model: EMBEDDING_NAME,
});

export async function embedTexts(texts: string[]): Promise<number[][]> {
	return await bookEmbeddings.embedDocuments(texts);
}

export async function embedDocuments(docs: Document[]): Promise<number[][]> {
	const contents = docs.map((d) => d.pageContent);
	return await embedTexts(contents);
}

export async function embedQuery(query: string): Promise<number[]> {
	return await bookEmbeddings.embedQuery(query);
}
