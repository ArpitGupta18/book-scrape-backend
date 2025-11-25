import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT;
export const SERVER_URL = process.env.SERVER_URL;
export const CHROMA_URL = process.env.CHROMA_URL;

export const GOOGLE_API_KEY: string = process.env.GOOGLE_API_KEY || "";
export const MODEL_NAME: string = process.env.MODEL_NAME || "";
export const EMBEDDING_NAME: string = process.env.EMBEDDING_NAME || "";
export const COLLECTION_NAME: string = process.env.COLLECTION_NAME || "";
