import express from 'express';
import mongoose from 'mongoose';
import userRouter from './routers/userRouter.js';
import jwt from "jsonwebtoken"
import authenticate from "./middlewares/authenticate.js"


import dns from "node:dns";

dns.setServers(["1.1.1.1", "8.8.8.8"]);


const mongodbURI = "mongodb+srv://admin:1234@cluster0.cvglgh1.mongodb.net/?appName=Cluster0"

mongoose.connect(mongodbURI).then(() => {
  console.log('Connected to MongoDB')
    }
)

const app = express();


app.use(express.json());

app.use(authenticate);

app.use("/users", userRouter)



app.listen(3000, ()=> {
  console.log("server start successfully");
});

 



