import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      minlength: 2,
      maxlength: 50,
      required: [true, "Name is required!"],
    },
    email: {
      type: String,
      trim: true,
      required: [true, "Email is required!"],
      unique: true,
      select: false,
      lowercase: true,
    },
    password: {
      type: String,
      trim: true,
      minlength: 8,
      required: [true, "Password is required!"],
    },
    role: {
      type: String,
      enum: ["custom", "seller", "admin"],
      default: "customer",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationtoken: {
      type: String,
      select: false,
    },
    refreshToken: {
      type: String,
      select: false,
    },
    resetpasswordtoken: {
      type: String,
      select: false,
    },
    resetpasswordexpire: {
      type: Date,
      select: false,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (clearTextPassword) {
  return bcrypt.compare(clearTextPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
