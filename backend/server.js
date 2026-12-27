
const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const pythonPath = path.join(
    __dirname,
    "venv",
    "Scripts",
    "python.exe"
);

app.get("/", (req, res) => {
    res.send("YouTube Transcript Downloader API is running!");
});

app.post("/api/transcript", (req, res) => {
    const { url } = req.body;

    if (!url || typeof url !== "string") {
        return res.status(400).json({
            success: false,
            message: "Please provide a YouTube URL."
        });
    }

    const scriptPath = path.join(__dirname, "transcript.py");

    const python = spawn(pythonPath, [scriptPath, url]);

    let output = "";
    let errorOutput = "";

    python.stdout.on("data", (data) => {
        output += data.toString();
    });

    python.stderr.on("data", (data) => {
        errorOutput += data.toString();
    });

    python.on("close", (code) => {
        if (code !== 0) {
            console.error(errorOutput);

            return res.status(500).json({
                success: false,
                message: "Transcript processing failed."
            });
        }

        try {
            const result = JSON.parse(output);
            res.json(result);
        } catch (error) {
            console.error(output, errorOutput);

            res.status(500).json({
                success: false,
                message: "Could not process transcript response."
            });
        }
    });

    python.on("error", (error) => {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Could not start Python."
        });
    });
});

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});