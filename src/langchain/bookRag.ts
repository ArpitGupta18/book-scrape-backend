import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { GOOGLE_API_KEY, MODEL_NAME } from "../config/env.js";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { getRetriever } from "./retriever.js";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

const model = new ChatGoogleGenerativeAI({
	apiKey: GOOGLE_API_KEY,
	model: MODEL_NAME,
	temperature: 0.5,
});

const prompt = ChatPromptTemplate.fromMessages([
	[
		"system",
		`You are an expert and helpful assistant.
Use ONLY the provided context to answer the user.
If the answer is not in the context, reply: "I couldn't find the book."
\n\nContext:\n{context}`,
	],

	["human", "Question: {question}\n"],
]);

export const buildRagChain = async () => {
	const retriever = await getRetriever(40);
	const chain = RunnableSequence.from([
		async (input) => {
			const query =
				typeof input === "string"
					? input
					: input.question || input.input;

			const docs = await retriever.invoke(query);

			const context = docs.map((d) => d.pageContent).join("\n\n---\n\n");

			return {
				question: query,
				context,
			};
		},
		prompt,
		model,
		new StringOutputParser(),
	]);

	return chain;
};
