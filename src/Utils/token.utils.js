import jwt from "jsonwebtoken";
import { nanoid } from 'nanoid'


export const signToken = ({
  payLoad = {},
  signature = process.env.JWT_ACCESS_SECRET,
  options = {
    // expiresIn: "1y", // assign all options needed in services.
    // jwtid:nanoid()
  },

}) => {
  return jwt.sign(payLoad, signature,options);
  
};


export const verifyToken=({token="", signature=process.env.JWT_ACCESS_SECRET})=>{
return jwt.verify(token,process.env.JWT_ACCESS_SECRET);
}