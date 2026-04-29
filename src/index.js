import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./common/config/db.config.js";


dotenv.config({
    path: "./.env"   //set a path so even if we migrate this file, then we have access to the.env file
});

const PORT = process.env.PORT || 5000;

const start = async () => {
    //connect to a database (DB call will take time)
    await connectDB();

    //here we will listen to our express server
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    });

}

//here we are handling errors
start().catch((error) => {
    console.error("failed to start server", error)  //Logs the failure
    process.exit(1)   //This forcefully stops our app
})


