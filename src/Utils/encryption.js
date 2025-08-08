import CryptoJS from "crypto-js";

export const encrypt = (plaintext) => {
  return CryptoJS.AES.encrypt(plaintext, process.env.ENCRYPTION_KEY).toString();  // toString() to avoid buffer formate
};

export const decrypt = ({ cipherText }) => {
  return CryptoJS.AES.decrypt(cipherText, process.env.ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8); 
};

