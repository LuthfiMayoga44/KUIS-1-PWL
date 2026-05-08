require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const bukuroutes = require("./routes/bukuroutes");

const peminjamanroutes = require("./routes/peminjamanroutes");

const app = express();

connectDB();

app.use(express.json());

app.use("/books", bukuroutes);

app.use("/borrows", peminjamanroutes);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});