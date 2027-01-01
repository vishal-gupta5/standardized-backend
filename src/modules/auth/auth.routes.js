import { Router } from "express";
import * as controller from "./auth.controller.js";
import validate from "../../common/middleware/validate-middleware.js";
import RegisterDto from "./dto/register-dto.js";
import LoginDto from "./dto/login-dto.js";
import { authenticate } from "./auth.middleware.js";

const authRoute = Router();

authRoute.post("/register", validate(RegisterDto), controller.register);
authRoute.post("/login", validate(LoginDto), controller.login);
authRoute.post("/logout", authenticate, controller.logout);
authRoute.get("/me", authenticate, controller.getMe);

export default authRoute;
