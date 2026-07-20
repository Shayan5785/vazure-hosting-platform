/**
 * Returns a canonical https clone URL (no .git suffix) or null if invalid.
 */
export function parseGithubHttpsRepoUrl(raw: unknown): string | null {
    if (typeof raw !== "string") return null;

    let s = raw.trim().replace(/\/+$/, "");
    if (!s) return null;

    let url: URL;
    try {
        url = new URL(s);
    } catch {
        return null;
    }

    if (url.protocol !== "https:") return null;

    const host = url.hostname.toLowerCase();
    if (host !== "github.com" && host !== "www.github.com") return null;
    if (url.username || url.password || url.search || url.hash) return null;

    const segments = url.pathname.split("/").filter(Boolean);
    if (segments.length !== 2) return null;

    const owner = segments[0];
    const repoSegment = segments[1];
    if (owner === undefined || repoSegment === undefined) return null;

    // GitHub login: alphanumeric and hyphens; cannot start/end with hyphen (pragmatic check).
    if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(owner)) return null;

    let repo = repoSegment;
    if (repo.toLowerCase().endsWith(".git")) {
        repo = repo.slice(0, -4);
    }
    if (!repo || !/^[a-zA-Z0-9._-]+$/.test(repo)) return null;

    return `https://github.com/${owner}/${repo}`;
}
