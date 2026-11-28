import express from "express";

const app = express();

const PORT: number = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to ReserveX");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "ReserveX",
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`ReserveX running on port ${PORT}`);
});