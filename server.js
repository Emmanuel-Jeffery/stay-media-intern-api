
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const Intern = require("./models/Intern");

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());

// GET all interns
app.get("/interns", async (req, res) => {
    try {
        const interns = await Intern.find();

        res.status(200).json(interns);

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving interns",
            error: error.message
        });
    }
});
// POST a new intern
app.post("/interns", async (req, res) => {
    try {
        const newIntern = await Intern.create(req.body);

        res.status(201).json({
            message: "Intern added successfully!",
            intern: newIntern
        });

    } catch (error) {
        res.status(400).json({
            message: "Error adding intern",
            error: error.message
        });
    }
});

// GET /
app.get("/", (req, res) => {
    res.send("Welcome to Stay Media Intern API!");
});

// Start server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();