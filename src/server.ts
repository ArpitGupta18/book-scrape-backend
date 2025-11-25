import app from "./app.js";
import { SERVER_URL, PORT } from "./config/env.js";

app.listen(PORT, () => {
	console.log(`Server is running on ${SERVER_URL}:${PORT}`);
});
