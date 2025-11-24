export interface Book {
	title: string | null;
	price: string | null;
	rating: string | null;
	image: string | null;
	url: string | null;
	category: string | null;
	description: string | null;
	availability: string | null;
	productInfo: Record<string, string> | null;
}
