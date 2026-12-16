// This will "configure the connection" of our project with our database
import {PrismaClient} from "@prisma/client";

//This is a configuration which will help us not to break our entire project if there is an issue in our database

// And it will show us different kinds of logs depending on the enviroment whether it is "development" or "production"
const prisma = new PrismaClient({
    log : process.on.env.NODE_ENV === "development" ? 
    ["query", "error", "warn"] :
    ["error"]
})


// Connect our database
const connectDB = async() => {
    try{
        await prisma.$connect();
        console.log("Database connected via Prisma");
    }
    catch(error){
        console.error(`Database connection error: ${error.message}`);
        process.exit(1);
    }
};


// Disconnect our database
const disconnectDB = async() => {
    await prisma.$disconnect();
};

export {connectDB, disconnectDB, prisma};