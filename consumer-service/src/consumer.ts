import amqp from 'amqplib';
import mysql from 'mysql2/promise';

async function start() {
    try {
        const db = await mysql.createConnection({
            host: process.env.MYSQL_HOST,
            user: process.env.MYSQL_USER,
            password: process.env.MYSQL_PASSWORD,
            database: process.env.MYSQL_DATABASE
        });

        const conn = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
        const channel = await conn.createChannel();
        await channel.assertQueue('user_activity_events', { durable: true });

        console.log("Consumer started. Waiting for messages...");

        channel.consume('user_activity_events', async (msg) => {
            if (msg) {
                const data = JSON.parse(msg.content.toString());
                console.log("Processing event:", data.event_type);

                await db.execute(
                    'INSERT INTO user_activities (user_id, event_type, timestamp, metadata) VALUES (?, ?, ?, ?)',
                    [data.user_id, data.event_type, data.timestamp, JSON.stringify(data.metadata)]
                );

                channel.ack(msg);
            }
        });
    } catch (error) {
        console.error("Consumer Error:", error);
        setTimeout(start, 5000); // Retry after 5 seconds
    }
}

start();