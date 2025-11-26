import express from "express";
import userRoutes from "./routes/userRoutes";
const port= 3000;

const app = express();
app.use(express.json());




app.use("/users", userRoutes);

app.listen(port, () => console.log("Server running on port 3000"));

export default app;
