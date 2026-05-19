authservice.js
import bcrypt from "bcryptjs";

import { User }
    from "../users/user.model.js";

import { ApiError }
    from "../../common/utils/ApiError.js";

import { generateToken }
    from "../../common/utils/generateToken.js";

export const registerUser = async (
    data
) => {

    const existingUser =
        await User.findOne({
            email: data.email
        });

    if (existingUser) {

        throw new ApiError(
            400,
            "User already exists"
        );
    }

    const hashedPassword =
        await bcrypt.hash(
            data.password,
            10
        );

    const user =
        await User.create({
            ...data,
            password: hashedPassword
        });

    return user;
};

export const loginUser = async (
    email,
    password
) => {

    const user =
        await User.findOne({ email });

    if (!user) {

        throw new ApiError(
            401,
            "Invalid Credentials"
        );
    }

    const isMatch =
        await bcrypt.compare(
            password,
            user.password
        );

    if (!isMatch) {

        throw new ApiError(
            401,
            "Invalid Credentials"
        );
    }

    const token =
        generateToken({
            id: user._id
        });

    return {
        user,
        token
    };
};