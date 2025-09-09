import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

export async function hashPassword(password) {  
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

export async function comparePassword(plainPassword, hashedPassword) {
  return await bcrypt.compare(plainPassword, hashedPassword);
}

export async function genrateResetPasswordToken() {
  const resetPasswordToken = await uuidv4();
  const resetPasswordTokenCreatedAt = await new Date();
  const resetPasswordTokenExpireAt = await new Date();
  resetPasswordTokenExpireAt.setHours(resetPasswordTokenExpireAt.getHours() + 1);
  
  return {
    resetPasswordToken,
    resetPasswordTokenCreatedAt,
    resetPasswordTokenExpireAt
  };
}