import {
	loadBooksFromJson,
	convertBooksToDocuments,
} from "../langchain/documentBuilder.js";
import { addDocumentsToVectorStore } from "../vectorstore/chroma.js";

async function buildVectorStore() {
	console.log("Loading books...");
	const books = loadBooksFromJson();

	console.log("Building documents...");
	const docs = convertBooksToDocuments(books);

	console.log("Adding to vector store...");
	await addDocumentsToVectorStore(docs);

	console.log("Vector store build complete!");
}

buildVectorStore().catch((e) => console.error(e));
