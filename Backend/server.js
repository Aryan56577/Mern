const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const routes = require('./routes/index'); // this should export your router

const chief = express();

// Middleware chief=routes
chief.use(express.json());
chief.use(cors({
    origin:["http://localhost:5173","http://localhost:5174"],
    methods:["GET","POST","PUT","DELETE"],
    credentials: true
}));

// Mount routes at /api
chief.use(routes); // ← this is key

// Connect to MongoDB

mongoose.connect("mongodb+srv://aryanjasrotia59_db_user:aryan24@merncluster.9cbsrz4.mongodb.net/mernDB?retryWrites=true&w=majority")

.then(() => {
    const PORT = 5000;
    chief.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
    console.log("Connected to MongoDB")
})
.catch((err)=>{
    console.log("Connection failed", err)
})
