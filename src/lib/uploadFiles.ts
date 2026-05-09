import { BlobServiceClient } from '@azure/storage-blob';
import getAllFiles from './getAllFiles.js';
import path from 'path';

const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING || "";
const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);

export const uploadFiles = async (id: string, localFolderPath: string) => {
    const containerName = "source-code";
    const containerClient = blobServiceClient.getContainerClient(containerName);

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