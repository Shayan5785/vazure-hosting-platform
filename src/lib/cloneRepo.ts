import { simpleGit } from "simple-git";
import generateRandomId from "./generateRandomId.js";
import path from "path";
import { dirnameFromMeta } from "./dirname.js";

const __dirname = dirnameFromMeta(import.meta.url);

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