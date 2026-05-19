userservice.js
import { User } from "./user.model.js";

export const getProfile = async (
    userId
) => {

    return await User.findById(userId)
        .select("-password");
};