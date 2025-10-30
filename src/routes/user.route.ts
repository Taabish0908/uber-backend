import express from "express";
import {
  loginValidator,
  registerCaptainValidator,
  registerUserValidator,
} from "../validators/auth.validators.js";
import { validateHandler } from "../validators/validators.js";
import {
  loginUser,
  logout,
  myProfile,
  registerCaptain,
  registerUser,
} from "../controllers/user.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.post(
  "/register",
  registerUserValidator(),
  validateHandler,
  registerUser
);
router.post("/login", loginValidator(), validateHandler, loginUser);
router.get("/profile", isAuthenticated, myProfile);
router.get("/logout", isAuthenticated, logout);
router.post(
  "/captain/register",
  registerCaptainValidator(),
  validateHandler,
  registerCaptain
);

export default router;
