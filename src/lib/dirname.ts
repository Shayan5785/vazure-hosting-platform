import { fileURLToPath } from "node:url";
import path from "node:path";

export function dirnameFromMeta(importMetaUrl: string): string {
    return path.dirname(fileURLToPath(importMetaUrl));
}
