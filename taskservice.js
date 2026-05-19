taskservice.js
import { Task }
    from "./task.model.js";

export const createTask = async (
    data,
    userId
) => {

    return await Task.create({
        ...data,
        user: userId
    });
};

export const getTasks = async (
    userId
) => {

    return await Task.find({
        user: userId
    });
};