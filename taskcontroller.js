taskcontroller.js
import * as taskService
    from "./task.service.js";

export const createTask = async (
    req,
    res,
    next
) => {

    try {

        const task =
            await taskService.createTask(
                req.body,
                req.user.id
            );

        res.status(201).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};

export const getTasks = async (
    req,
    res,
    next
) => {

    try {

        const tasks =
            await taskService.getTasks(
                req.user.id
            );

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};