import "dotenv/config";
import fs from "node:fs";
import express from "express";
import cors from "cors";
import path from "path";
import cloneRepo from "./lib/cloneRepo.js";
import { dirnameFromMeta } from "./lib/dirname.js";
import { parseGithubHttpsRepoUrl } from "./lib/parseGithubRepoUrl.js";
import { uploadFiles } from "./lib/uploadFiles.js";
import { sendMessageToQueue } from "./lib/queueService.js";

const __dirname = dirnameFromMeta(import.meta.url);

const app = express();

app.use(cors());
app.use(express.json());

app.post('/', async (req, res) => {
    const { url } = req.body;

    const repoUrl = parseGithubHttpsRepoUrl(url);
    if (!repoUrl) {
        return res.status(400).json({ message: "Invalid GitHub URL provided." });
    }

    if (!process.env.AZURE_STORAGE_CONNECTION_STRING?.trim()) {
        return res.status(500).json({
            message: "Server misconfiguration: AZURE_STORAGE_CONNECTION_STRING is not set.",
        });
    }

    try {
        const id = await cloneRepo(repoUrl);
        const folderPath = path.join(__dirname, "../out", id);

        await uploadFiles(id, folderPath);

        await sendMessageToQueue({ id: id, timestamp: Date.now() });

        fs.rmSync(folderPath, { recursive: true, force: true });

        res.status(200).json({ id: id, message: "Repository cloned successfully" });
    } catch (error) {
        console.error("POST / clone or upload failed:", error);
        res.status(500).json({ message: "Internal server error during cloning." });
    }
});

app.listen(3000, () => {
    console.log("Upload Service is running on port 3000");
});