export const selectors = {
	bookCard: ".product_pod",
	card: {
		title: "h3>a",
		price: ".price_color",
		image: "img",
		rating: ".star-rating",
		link: "h3>a",
	},
	details: {
		description: "#product_description ~ p",
		availability: ".instock.availability",
		productInfo: "table.table.table-striped tr",
		category: "ul.breadcrumb li:nth-child(3) > a",
	},
};
