const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./db");

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

const authRoutes = require("./routes/auth");

app.use("/", authRoutes);

app.get("/", (req, res) => {

    res.send("Server Running Successfully");

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});