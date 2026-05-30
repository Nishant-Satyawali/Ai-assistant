import express from "express";
import { askToAssistance, getCurrentUser, updateAssistance } from "../controllers/User.controller.js";
import isAuth from "../middleware/isAuth.js"
import upload from "../config/multer.js";

const userRouter = express.Router()
userRouter.get("/current",isAuth,getCurrentUser)
userRouter.post("/update",isAuth,upload.single("assistantImg"),updateAssistance)
userRouter.post("/asktoassistant",isAuth,askToAssistance)

export default userRouter