import { Document } from "@langchain/core/documents";
import fs from "fs";
import path from "path";
import { type Book } from "../types/book.types.js";

export function loadBooksFromJson(): Book[] {
	const filePath = path.join(process.cwd(), "src", "data", "books-1.json");
	const fileData = fs.readFileSync(filePath, "utf-8");
	const json = JSON.parse(fileData);

	return json.books;
}

export function convertBooksToDocuments(books: Book[]): Document[] {
	return books.map((book) => {
		let contentParts = [];

		if (book.title) contentParts.push(`Title: ${book.title}`);
		if (book.category) contentParts.push(`Category: ${book.category}`);
		if (book.description)
			contentParts.push(`Description: ${book.description}`);
		if (book.price) contentParts.push(`Price: ${book.price}`);
		if (book.rating) contentParts.push(`Rating: ${book.rating}`);
		if (book.availability)
			contentParts.push(`Availability: ${book.availability}`);

		let pageContent = contentParts.join("\n");

		return new Document({
			pageContent,
			metadata: {
				title: book.title,
				category: book.category,
				price: book.price,
				rating: book.rating,
				url: book.url,
			},
		});
	});
}
