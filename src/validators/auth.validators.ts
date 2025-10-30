import { body, ValidationChain } from "express-validator";

export const registerUserValidator = () => [
  body("firstName")
    .notEmpty()
    .withMessage("First name is required")
    .bail()
    .isString()
    .withMessage("First name must be a string")
    .bail(),

  body("lastName")
    .optional()
    .isString()
    .withMessage("Last name must be a string")
    .bail(),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Email must be a valid email address")
    .bail(),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isString()
    .withMessage("Password must be a string")
    .bail(),

  body("profileImage")
    .optional()
    .isString()
    .withMessage("Profile image must be a string")
    .bail(),
];

export const loginValidator = () => [
  body("email").isEmail(),
  body("password").isString(),
];

export const registerCaptainValidator = () => [
  body("firstName")
    .notEmpty()
    .withMessage("First name is required")
    .bail()
    .isString()
    .withMessage("First name must be a string")
    .bail(),

  body("lastName")
    .optional()
    .isString()
    .withMessage("Last name must be a string")
    .bail(),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Email must be a valid email address")
    .bail(),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isString()
    .withMessage("Password must be a string")
    .bail(),

  body("profileImage")
    .optional()
    .isString()
    .withMessage("Profile image must be a string")
    .bail(),

  body("vehicle.color")
    .isString()
    .withMessage("Vehicle color must be a string")
    .bail(),
  body("vehicle.plate")
    .isString()
    .withMessage("Vehicle plate must be a string")
    .bail(),
  body("vehicle.capacity")
    .isNumeric()
    .withMessage("Vehicle capacity must be a number")
    .bail(),
  body("vehicle.vehicleType")
    .isString()
    .withMessage("Vehicle type must be a string")
    .bail(),
];
