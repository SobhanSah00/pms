import { Router } from "express";
import { validate } from "../middleware/validate";
import { authMiddleware } from "../middleware/auth";
import { updateUserSchema, changePasswordSchema } from "../schemas";
import { getMe, updateMe, deleteMe, changePasswordHandler, getUserByIdHandler } from "../controllers/userController";

const router = Router();

router.use(authMiddleware);

router.get("/me", getMe);
router.put("/me", validate(updateUserSchema), updateMe);
router.delete("/me", deleteMe);
router.patch("/me/password", validate(changePasswordSchema), changePasswordHandler);
router.get("/:userId", getUserByIdHandler);

export default router;