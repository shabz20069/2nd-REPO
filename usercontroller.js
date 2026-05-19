usercontroller.js
import * as userService
    from "./user.service.js";

export const profile = async (
    req,
    res,
    next
) => {

    try {

        const user =
            await userService.getProfile(
                req.user.id
            );

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        next(error);
    }
};