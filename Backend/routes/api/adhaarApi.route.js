
const router = require("express").Router();
const { usercontroller, getUsers } = require("../../controllers/usercontroller");
const loginController = require("../../controllers/logincontroller");
const checkToken = require("../../middleware/checkToken");
const googleLogin = require("../../controllers/googlelogin");
const uploadController = require("../../controllers/uploadController");
// Signup
router.post("/user", usercontroller);

// Login
router.post("/login", loginController);

// Get all users
router.get("/users",checkToken, getUsers);
//logingoogle
router.post("/google", googleLogin);
//upload route
router.post("/upload",upload.single("file"),uploadController)

module.exports = router;
