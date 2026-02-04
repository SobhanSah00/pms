import { Router } from "express";
import { validate } from "../middleware/validate";
import { authMiddleware } from "../middleware/auth";
import { addMemberSchema, updateMemberRoleSchema } from "../schemas";
import { addMemberHandler, getMembersHandler, updateMemberHandler, removeMemberHandler } from "../controllers/projectMemberController";

const router = Router({ mergeParams: true });

router.use(authMiddleware);

router.post("/", validate(addMemberSchema), addMemberHandler);
router.get("/", getMembersHandler);
router.patch("/:userId", validate(updateMemberRoleSchema), updateMemberHandler);
router.delete("/:userId", removeMemberHandler);

export default router;