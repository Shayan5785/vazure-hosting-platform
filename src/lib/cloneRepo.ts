import { simpleGit } from "simple-git";
import generateRandomId from "./generateRandomId.js";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const git = simpleGit();

export default async function cloneRepo(url: string): Promise<string> {

    const id = generateRandomId();
    try {
        await git.clone(
            url,
            path.join(__dirname, `../../out/${id}`)
        );
        return id;
    } catch (err) {
        console.error("Git clone error:", err);
        throw new Error('Failed to clone repository');
    }
}