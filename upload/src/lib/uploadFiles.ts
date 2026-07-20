import { BlobServiceClient } from "@azure/storage-blob";
import path from "path";
import getAllFiles from "./getAllFiles.js";

function getBlobServiceClient(): BlobServiceClient {
    const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING?.trim();
    if (!connectionString) {
        throw new Error("AZURE_STORAGE_CONNECTION_STRING is not set");
    }
    return BlobServiceClient.fromConnectionString(connectionString);
}

export const uploadFiles = async (id: string, localFolderPath: string) => {
    const blobServiceClient = getBlobServiceClient();
    const containerName = "source-code";
    const containerClient = blobServiceClient.getContainerClient(containerName);

    await containerClient.createIfNotExists();

    const files = getAllFiles(localFolderPath);

    for (const file of files) {
        const relativePath = path.relative(localFolderPath, file).replace(/\\/g, "/");
        const blobName = `output/${id}/${relativePath}`;

        const blockBlobClient = containerClient.getBlockBlobClient(blobName);

        console.log(`Uploading: ${blobName}`);

        await blockBlobClient.uploadFile(file);
    }

    console.log(`All files for ${id} uploaded to Azure!`);
};