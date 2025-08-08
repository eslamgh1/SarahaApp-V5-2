import { userModel } from "../../DB/Models/user.model.js";
import { decrypt } from "../../Utils/encryption.js";
import { successResponse } from "../../Utils/successResponse.utils.js";
import jwt from "jsonwebtoken";
import { verifyToken } from "../../Utils/token.utils.js";

export const getSingleUser = async (req, res, next) => {
  req.user.phone = decrypt({ cipherText: req.user.phone });

  return successResponse({
    res,
    statusCode: 200,
    message: "user is fetched successfully",
    data: { user: req.user },
  });
};
export const updateUser = async (req, res, next) => {

  const { _id } = req.user;
  const { firstName, lastName, email, age } = req.body;

  const user = await userModel.findByIdAndUpdate(_id,{firstName, lastName, email, age})
    if (!user) {
    return next(new Error("User not found", { cause: 404 }));
  
  }

  return successResponse({
    res,
    statusCode: 200,
    message: "user is updated successfully",
    data: { user: user },
  });
};
