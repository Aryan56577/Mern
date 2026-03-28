const RegisterModel = require("../model/Register.model");
const bcrypt = require("bcryptjs");
const { RegisterValidation } = require("../model/RegisterValidation");

// REGISTER
const usercontroller = async (req, res) => {
  console.log("REGISTER HIT");

  // Step 1: validate request
  const registerData = await RegisterValidation.validateAsync(req.body);
  console.log("VALIDATED DATA:", registerData);

  // Step 2: extract data
  const { username, email, password } = registerData;

  // Step 3: check email in DB
  const registerDataCheck = await RegisterModel.findOne({ email });
  console.log("registerDataCheck",registerDataCheck)
  if (registerDataCheck) {
    return res.status(400).json({
      success: false,
      message: "Email already exists",
    });
  }

  // Step 4: hash password
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // Step 5: save user
  const registerModel = new RegisterModel({
    username,
    email,
    password: hashedPassword,
  }); 

  await registerModel.save();

  // Step 6: response
  res.json({ status: "Registration Successful" });
};

// LOGIN
const login = async (req, res) => {
  console.log("LOGIN HIT");
  res.json({ message: "Login API working" });
};

// GET USERS
const getUsers = async (req, res) => {
  console.log("GET HIT");
  const users = await RegisterModel.find();
  res.json(users);
};

// EXPORT
module.exports = {
  usercontroller,
  login,
  getUsers,
};
