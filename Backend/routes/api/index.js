
const express = require("express");
const router = express.Router();

// Adhaar API route ko include karo
const adhaarApi = require("./adhaarApi.route");

// Mount the Adhaar API under /adhaarApi
router.use("/adhaarApi", adhaarApi);

module.exports = router;


       