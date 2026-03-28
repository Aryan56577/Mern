const Joi = require("joi");


const RegisterValidation = new Joi.object({
  email: Joi.string()
    .min(3)
    .max(30)
    .required(),

  password: Joi.string()
    
    .required(),
});




module.exports = {RegisterValidation}
