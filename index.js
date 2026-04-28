import dotenv from "dotenv";
import app from "./src/app.js";
import { connectDB } from "./src/db/index.js";
// Load environment variables
dotenv.config();

await connectDB();

const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
});
