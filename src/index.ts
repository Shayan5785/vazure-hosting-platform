import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import cloneRepo from "./lib/cloneRepo.js";
import { dirnameFromMeta } from "./lib/dirname.js";
import { uploadFiles } from "./lib/uploadFiles.js";

const __dirname = dirnameFromMeta(import.meta.url);

const app = express();

app.use(cors());
app.use(express.json());

app.post('/', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ message: 'URL is required' });
    }

    const githubRegex = /^(https:\/\/github\.com\/[a-zA-Z0-9-]+\/[a-zA-Z0-9.-]+(\.git)?)$/;
    if (!githubRegex.test(url)) {
        return res.status(400).json({ message: 'Invalid GitHub URL provided.' });
    }

    if (!process.env.AZURE_STORAGE_CONNECTION_STRING?.trim()) {
        return res.status(500).json({
            message: "Server misconfiguration: AZURE_STORAGE_CONNECTION_STRING is not set.",
        });
    }

    try {
        const id = await cloneRepo(url);
        const folderPath = path.join(__dirname, "../out", id);

        await uploadFiles(id, folderPath);

        // Optional: Delete the local folder after upload to save space
        // fs.rmSync(folderPath, { recursive: true });

        res.status(200).json({ id: id, message: "Repository cloned successfully" });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error during cloning.' });
    }
});

app.listen(3000, () => {
    console.log("Upload Service is running on port 3000");
});