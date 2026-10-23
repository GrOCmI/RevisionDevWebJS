import { Router } from "express";
import articleRouter from "./article.js";
import userRouter from "./user.js";

const router = new Router();

router.use("/articles", articleRouter);
router.use("/users", userRouter);

export default router;