
//google o auth
const mongoose = require("mongoose");

const registerSchema = new mongoose.Schema({
  username: String,
  email: { type: String, required: true },
  password: String,
  avatar: String,
  provider: {
    type: String,
    default: "local",
  },
});
module.exports = mongoose.model("User", registerSchema);