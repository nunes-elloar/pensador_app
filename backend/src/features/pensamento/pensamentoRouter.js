import { Router } from "express";
import { listarPensamentos } from "./pensamentoController.js";

import { verifyToken } from "../../middleware/verifyToken.js";
const router =  Router();

router.get("/", verifyToken, listarPensamentos)

export default router