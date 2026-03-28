
const router = require('express').Router();
const userRoutes = require("./api");        // uses api/index.js
const adhaarRoutes = require("./api/adhaarApi.route");

router.use("/api", userRoutes);        // /api/user, /api/login, /api/users
router.use("/adhaar", adhaarRoutes); // /api/adhaar/...

module.exports = router;




