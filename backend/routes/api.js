import { Router } from "express";
import articleRouter from "./article.js";
import userRouter from "./user.js";
import authRouter from "./auth.js";

const router = new Router();

router.use("/articles", articleRouter);
router.use("/users", userRouter);
router.use("/auth", authRouter);

export default router;