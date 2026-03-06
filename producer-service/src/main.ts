import express, { Request, Response } from 'express';
import amqp from 'amqplib';

const app = express();
app.use(express.json());

const QUEUE = 'user_activity_events';

app.post('/api/v1/events/track', async (req: Request, res: Response) => {
    try {
        const { user_id, event_type, timestamp, metadata } = req.body;

        // Validation
        if (!user_id || !event_type || !timestamp) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
        const channel = await connection.createChannel();
        await channel.assertQueue(QUEUE, { durable: true });

        channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify(req.body)));

        await channel.close();
        await connection.close();

        res.status(202).json({ message: "Event Accepted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.get('/health', (req, res) => res.status(200).send("OK"));

app.listen(8000, () => console.log("Producer API running on port 8000"));