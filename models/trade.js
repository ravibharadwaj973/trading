const mongoose = require("mongoose");

const tradeSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    ref:"User"
  },
  symbol: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  trade: {
    type: String,
    required: true,
    enum:["buy","sell"]
    
  }
},
 {
   timestamps: true,
 });
module.exports=mongoose.model("Trade",tradeSchema)
