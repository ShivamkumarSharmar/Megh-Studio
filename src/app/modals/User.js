import mongoose, { Schema, model, models } from 'mongoose';

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  mobile: {
    type: String,
    required: true,
    unique: true,
  },
  secure_password: {
    type: String,
    required: true,
  },
  resetPasswordToken: {
    type: String,
  },
  resetPasswordTokenCreatedAt: {
    type: String,
  },
  resetPasswordTokenExpireAt: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  location: [
    {
      country: { type: String, required: true, },
      state: { type: String, required: true, },
      city: { type: String, required: true, },
      countryName: { type: String, required: true, },
      stateName: { type: String, required: true, },
      cityName: { type: String, required: true, },
      address1: { type: String, required: true, },
      address2: { type: String },
      pincode: { type: String, required: true, },
      default: { type: Boolean, default: false }
    }
  ],
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  }
});

const User = models.User || model('User', userSchema);

export default User;