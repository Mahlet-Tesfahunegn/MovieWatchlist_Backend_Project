import express from "express";
import {config} from 'dotenv';
import { connectDB, disconnectDB } from "./config/db.js";

// Import Routes
import moviesRoutes from "./routes/movies.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoute.js";

// 
config();

// Connect our Database
connectDB();

// 
const app = express();

// Parsing the request data to a suitable format
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// Routes
app.use("/movies", moviesRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);


// Listening to our PORT
const PORT = 1600;
const server = app.listen(PORT, (err) => { 
  if (err) console.log(err);
  console.log(`Server running on PORT http://localhost/${PORT}`);
});


// Disconnectig our Database incase there is an issue with our app. There could be one of the following three issues:- 
//1: Unhandled promise rejections(e.g: database connection errors..)
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  // Here we are using "server.close" and giving it an asynchronous function argument to  close our server but before that we waiting till we disconnect our database
  server.close(async() => {
    await disconnectDB();
    process.exit(1);
  })
});

// Uncaught Exception
process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception:", err);
  await disconnectDB();
  process.exit(1);
  
});

//3: SIGTERM (It will gracefully shutdown our app and disconnect our database before exiting normally)
process.on("SIGTERM", (err) => {
  console.error("SIGTERM  recieved, shutting down gracefully");
  server.close(async() => {
    await disconnectDB();
    process.exit(1);
  })
});