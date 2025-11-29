const mongoose=require("mongoose")
const userSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String },
    email: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

// 🧩 MODEL → collection = users
const User = mongoose.model("User", userSchema);
module.exports=User;