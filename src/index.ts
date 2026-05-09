import express from 'express';
import cors from 'cors';
import cloneRepo from './lib/cloneRepo.js';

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

    try {
        const id = await cloneRepo(url);
        res.status(200).json({ id: id, message: "Repository cloned successfully" });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error during cloning.' });
    }
});

app.listen(3000, () => {
    console.log("Upload Service is running on port 3000");
});