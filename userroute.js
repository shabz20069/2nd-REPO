userroute.js
import express from "express";

import { profile }
    from "./user.controller.js";

import { authMiddleware }
    from "../../common/middleware/auth.middleware.js";

const router = express.Router();

router.get(
    "/profile",
    authMiddleware,
    profile
);

export default router;