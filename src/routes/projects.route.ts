import { Router } from "express";
import { validate } from "../middleware/validate";
import { authMiddleware } from "../middleware/auth";
import { createProjectSchema, updateProjectSchema } from "../schemas";
import {
  createProjectHandler,
  getProjectsHandler,
  getProjectByIdHandler,
  updateProjectHandler,
  deleteProjectHandler,
} from "../controllers/projectController";

const router = Router();

router.use(authMiddleware);

router.post("/", validate(createProjectSchema), createProjectHandler);
router.get("/", getProjectsHandler);
router.get("/:projectId", getProjectByIdHandler);
router.put("/:projectId", validate(updateProjectSchema), updateProjectHandler);
router.delete("/:projectId", deleteProjectHandler);

export default router;