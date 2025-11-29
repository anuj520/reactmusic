import express from 'express';
import { home,login,register, user } from "./../Controllers/auth-controllers.js";
import {loginSchema, signupSchema} from "../validation/auth-validation.js"
import{validate} from "../middleware/validation-middle.js"
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = express.Router();

router.route("/").get(home)
router.route('/register').post(validate(signupSchema),register)
router.route('/login').post(validate(loginSchema), login)
router.route('/user').get(authMiddleware, user)
export { router };
