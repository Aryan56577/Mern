const RegisterModel = require("../model/Register.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const loginController = async (req, res) => {
      console.log("REQ BODY 👉", req.body);

  try {
    const { email, password } = req.body;
    
  console.log("EMAIL:", email);
  console.log("PASSWORD:", password);

    const user = await RegisterModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log(isMatch)
    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const jwtToken = jwt.sign(
      { id: user._id },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.cookie("jwttoken",jwtToken,{
        
      maxAge:3600,
    
    })
    res.status(200).json({
      message:"login successful",
      success: true,
      jwtToken:jwtToken
     
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = loginController;
