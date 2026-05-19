taskroutes.js
import express from "express";

import {
    createTask,
    getTasks
} from "./task.controller.js";

import { authMiddleware }
    from "../../common/middleware/auth.middleware.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    createTask
);

router.get(
    "/",
    authMiddleware,
    getTasks
);



