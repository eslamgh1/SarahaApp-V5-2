import mongoose from "mongoose";
// // collection [in Data base app]= model [in folder structure]

export const genderEnum = {
  male: "male",
  female: "female",
};

export const userRoles = {
  user: "user",
  admin: "admin",
};


export const providers = {
  system: "SYSTEM",
  google: "GOOGLE",
};

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxLenghth: 10,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minLength: 2,
      maxLength: 10,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: function(){
        return this.provider === providers.system ? true: false; 
      }
    },
    age: {
      type: Number,
      required: false,
      min: 18,
      max: 60,
    },
    gender: {
      type: String,
      enum: {
        values: Object.values(genderEnum), //["male", "female"]
        message: "Choose male or female",
      },
      default: genderEnum.male,
    },
    phone: String,
    confirmEmail: Date,
    confirmed: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: Object.values(userRoles),
      default: userRoles.user,
    },
    otps:{
      confirmation:String,
      resetPassword:String 
    },
    isConfirmed:{
      type:Boolean,
      default:false,
    },
    photo:String,
    provider:{
      type:String,
      enum:{
        values:Object.values(providers),
        message:"Provider must be either system or google"
      },
      default:providers.system,
    }
  },
  
  {
    timestamps: true,
  }
);

export const userModel =
  mongoose.models.User || mongoose.model("User", userSchema);
