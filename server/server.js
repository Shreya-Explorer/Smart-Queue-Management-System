const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

async function startServer() {

    try {

        await client.connect();

        console.log("MongoDB Connected");

        const db = client.db("smartQueueDB");

        const users = db.collection("tokens");

        // Generate Token
        app.post("/register", async (req, res) => {

            try {

                const userData = req.body;

                console.log(userData);

                await users.insertOne(userData);

                res.send("Token Generated Successfully");

            }

            catch (error) {

                console.log(error);

                res.status(500).send("Error Saving Data");

            }

        });

        // Fetch Tokens
        app.get("/users", async (req, res) => {

            try {

                const data = await users.find().toArray();

                res.json(data);

            }

            catch (error) {

                console.log(error);

                res.status(500).send("Error Fetching Data");

            }

        });

        app.listen(5000, () => {

            console.log("Server Running on Port 5000");

        });

    }

    catch (error) {

        console.log(error);

    }

}

startServer();