import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 1. Middleware: Allows the server to read JSON data
app.use(express.json());

// 2. Data: Our temporary memory list
let students = ["Alice", "Bob"];

// 3. API Routes: MUST come before express.static
// This is what the browser "calls" to get data
app.get("/api/students", (req, res) => {
  res.json(students);
});

// This is what the browser "calls" to send data
app.post("/api/students", (req, res) => {
  const { name } = req.body;
  if (name) {
    students.push(name);
    res.status(201).json({ message: "Added" });
  }
});

// 4. Serve the Frontend: Look for files in the 'public' folder
app.use(express.static(path.join(__dirname, "public")));

app.listen(3000, () => console.log("Server: http://localhost:3000"));
