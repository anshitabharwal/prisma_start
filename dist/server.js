// src/server.ts
import app from "./app";
import prisma from "./models/prismaClient";
const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
// Graceful Shutdown
process.on("SIGINT", async () => {
    console.log("Stopping server...");
    server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
    });
});
