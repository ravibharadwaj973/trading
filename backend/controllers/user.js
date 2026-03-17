const Users = require("../../models/users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const gentoken = (id, name, email) => {
  const token = jwt.sign(
    {
      name,
      id,
      email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
  return token;
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const exist = await Users.findOne({ email });
    if (!exist) {
      return res.status(403).json({
        success: false,
        message: "user doesnot exist",
      });
    }
    const isvalid = await bcrypt.compare(password, exist.password);
    if (!isvalid) {
      return res.status(403).json({
        success: false,
        message: "Wrong password",
      });
    }
    const token = gentoken(exist._id, exist.name, exist.email);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      data: { name: exist.name, email: exist.email },
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Loign failed",
    });
  }
};
const logout = (req, res) => {
  try {
    res.clearCookie("token")
    res.status(200).json({
      success:true,
      message:"Successfully logout"
    })
  } catch (error) {
     res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getme = async (req, res) => {
  try {
    console.log(req.user.email)
    const user = await Users.findOne({email:req.user.email}).select("-password")
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
      success: false,
    });
  }
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await Users.findOne({ email });
    
    if (exist) {
    return  res.status(402).json({
        message: "user is already exist , login Your accont",
        success: false,
        balance:exist.balance
      });
    }
    const gensalt = await bcrypt.genSalt(12);
    const hassPas = await bcrypt.hash(password, gensalt);
   
    const user = await Users.create({
      name,
      email,
      password: hassPas,
    
    });
    const token = gentoken(user._id, user.name, user.email);
    await user.save();
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({
      success: false,
      error: "Registration failed.",
    });
  }
};
const updateBalance=async (req, res)=>{
try {
    const user=await Users.findOneAndDelete({email:req.user.email})

 
res.json({
  balance:user.balance,
  message:"updated succesfully",
  success:true

})
} catch (error) {
  res.json({
 
  message:error.message,
  success:false

})
}
}
module.exports = { login, logout, register, getme ,updateBalance};
