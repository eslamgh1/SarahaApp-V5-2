import { Router } from "express";
import * as authServices from "./auth.service.js"
import { authentication } from "../../Middlewares/authentication.middleware.js";

const router = Router();

router.post("/signup",authServices.signUp)
router.post("/login",authServices.login)
router.put("/confirm",authServices.confirmEmail)
router.post("/logout",authServices.logoutAndRevokeToken)
router.post("/login-gmail",authServices.loginWithGmail)


export default router;  // import by any name
