import express from "express";
import userRouter from "./Routes/user.route.js";
import postRouter from "./Routes/post.route.js";
const app = express();
app.use(express.json());
app.use("/api/v1/users", userRouter);
app.use("/api/v1/post", postRouter);

// example route: http://localhost:4000/api/v1/users/register
export default app;
// app. js

// receives the request

// routes

// checks the address (URL path)
// and method (GET, POST, etc.)

// controller

// does, the task (fetching, saving,
// deleting, etc.) asked in the request
