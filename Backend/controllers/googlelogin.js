const axios = require("axios");
const RegisterModel = require("../model/Register.model");
const jwt = require("jsonwebtoken");

const googleLogin = async (req, res, next) => {
  try {
    const { access_token } = req.body;

    if (!access_token) {
      return res.status(400).json({ message: "Access token missing" });
    }

    // 🔹 Get user info from Google
    const googleRes = await axios.get(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }
    );

    console.log("GOOGLE DATA:", googleRes.data);

    const { email, name, picture } = googleRes.data;

    if (!email) {
      return res.status(400).json({ message: "Google email not found" });
    }

    // 🔹 Check if user exists
    // let user = await RegisterModel.findOne({ email });

    // 🔹 If not, create new user
    let user = await RegisterModel.findOne({email:email})
    if (!user) {
      console.log("CREATING NEW GOOGLE USER");

      user = await RegisterModel.create({
        username: name,
        email,
        avatar: picture,
        provider: "google",
        password: "", // important if password is not required
      });

      console.log("USER SAVED:", user);
    }

    // 🔹 Generate JWT
    const token = jwt.sign(
      { userId: user._id },
      "SECRET_KEY",
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Google login success",
      success: true,
      token,
      user,
    });

  } catch (error) {
    console.log("GOOGLE LOGIN ERROR:", error.response?.data || error.message);
    next(error);
  }
};

module.exports = googleLogin;