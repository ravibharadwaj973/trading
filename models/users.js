
const {connection}=require("mongoose")
const mongoose =require("mongoose")

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
 
      trim: true,
      minlength: 3,
      maxlength: 20,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      minlength: 6,
      required: true,
    },
balance: {
    type: Number,     
    default: 10000,   
    min: 0,           
  }
}, { timestamps: true });  // ✅ Auto createdAt/updatedAt

// ✅ Correct model definition
module.exports = mongoose.model("User", userSchema);