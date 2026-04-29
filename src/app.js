import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthCheck from "./module/healthCheck/healthcheck.controller.js";
dotenv.config();

const app = express();

//basic configuration
app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
// Serve static files from "public" folder
/*Static files = files that don’t need backend logic:
HTML, CSS, JS (frontend), Images, Fonts*/
app.use(express.static("public"));

//CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "https://localhost:5173",   //5173 is default port for vite
    credentials: true,  //so we can access cookies and other thing
    methods: ["GET", "POST", "PUT","PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))


//import healthCheck route
app.use("/api/v1/health-check", healthCheck)

app.get('/', (req, res) => res.send('Hello World!'));

export default app;