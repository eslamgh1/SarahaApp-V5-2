import revokeTokenModel from "../DB/Models/revoke-token.model.js";
import { userModel } from "../DB/Models/user.model.js";
import { verifyToken } from "../Utils/token.utils.js";

export const authentication = async(req,res, next)=>{
  const {authorization} = req.headers;

  if(!authorization){
    return next(new Error("Provide us access token" , {cause:404}))
  }
  
  if(!authorization.startsWith('Bearer')){
    return next(new Error("Invalid Token" , {cause:404}))
  }
  
  const OriginalToken = authorization.split(" ")[1]
  
  const decoded = verifyToken({token:OriginalToken})
  console.log(decoded);

    if(!decoded?.jti){
    return next(new Error("Invalid token" , {cause:401}))
  }

  const revokeToken= await revokeTokenModel.findOne({tokenId:decoded?.jti})
console.log({revokeToken})
  if(revokeToken?.tokenId){
    return next(new Error("Token is deleted" , {cause:401}))
  }


  const user = await userModel.findById(decoded._id)

  if (!user){
    return next(new Error("user not found" , {cause:404}))
  }
  req.user = user;

  return next();
}