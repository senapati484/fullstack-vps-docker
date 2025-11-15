import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:4000",

      // Add production URL
      // "https://your-production-url.com",
    ],
    credentials: true,
    // methods: ["GET", "POST"],
    // allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// API routes
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from Server" });
});

const port = 4000;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on port ${port}`);
});
