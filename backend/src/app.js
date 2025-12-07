import express from "express";

const app = express();

app.use(express.json());

import userRoutes from "./routers/user.route.js";

app.use("/api/v1/users", userRoutes);

// route : http://localhost:4000/api/v1/users/register

export default app;
