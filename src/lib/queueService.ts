import { QueueClient, QueueServiceClient } from '@azure/storage-queue';
import dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING || "";
const queueServiceClient = QueueServiceClient.fromConnectionString(connectionString);
const queueName = "build-queue";

export const sendMessageToQueue = async (message: object) => {

    const queueClient = queueServiceClient.getQueueClient(queueName);
    await queueClient.createIfNotExists();

    const messageString = JSON.stringify(message);
    const base64Message = Buffer.from(messageString).toString('base64');

    console.log(`Sending message to queue: ${messageString}`);
    await queueClient.sendMessage(base64Message);

    console.log("Message successfully queued!");
};