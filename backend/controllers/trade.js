const { getdata, getBalance } = require("../lib/tradedata");
const Holding = require("../../models/holding");
const Trade = require("../../models/trade");
const users = require("../../models/users");

const updateamount = async (userId, amount, a) => {
  try {
    const user = await users.findById(userId);
    console.log(userId);
    if (a === 0) {
      user.balance = Number(user.balance) - Number(amount);
    } else {
      user.balance = Number(user.balance) + Number(amount);
    }
    await user.save();
    return user.balance;
  } catch (error) {
    console.log(error.message);
  }
};
const buytrade = async (req, res) => {
  try {
    const { symbol, price, quantity } = req.body;

    if (!symbol) {
      return res.status(403).json({
        message: "select first company symbol",
        success: false,
      });
    }
    if (!price) {
      return res.status(403).json({
        message: "Enter price",
        success: false,
      });
    }
    if (!quantity || quantity <= 0) {
      return res.status(403).json({
        message: "Enter price",
        success: false,
      });
    }
    const user = req.user;

    const amount = price * quantity;
    const userbalance = await getBalance(user.email);

    if (amount > userbalance) {
      return res.status(403).json({
        message: "Insaficient Balance",
        success: false,
      });
    }

    const data = await getdata(symbol);
    const userBalance = await updateamount(user.email, amount, 0);

    if (Math.abs(data.regularMarketPrice - price) > 0.5) {
      return res.json({
        message: "stock price has changed , so refresh to get real price",
        success: false,
      });
    }
    const holding = await Holding.findOne({ userId: user.id, symbol });
    if (holding) {
      holding.quantity += quantity;
      await holding.save();
    } else {
      await Holding.create({
        userId: user.id,
        symbol,
        quantity,
        averagePrice: price,
      });
    }

    await Trade.create({
      userId: user.id,
      symbol,
      price,
      quantity,
      trade: "buy",
    });

    return res.status(200).json({
      message: `trade complete Mr/Mrs ${user.name}`,
      success: true,
      balance: userBalance,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
const selltrade = async (req, res) => {
  try {
    let { symbol, quantity, price } = req.body;

    // 1️⃣ Validate inputs
    if (!symbol) {
      return res.status(400).json({
        message: "Select a company symbol",
        success: false,
      });
    }

    if (!price) {
      return res.status(400).json({
        message: "Enter price",
        success: false,
      });
    }

    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        message: "Invalid quantity",
        success: false,
      });
    }

    const user = req.user;

    // Normalize symbol
    symbol = symbol.toUpperCase();

    // 2️⃣ Get latest market price
    const data = await getdata(symbol);

    if (Math.abs(data.regularMarketPrice - price) > 0.5) {
      return res.status(409).json({
        message: "Stock price changed, refresh to get latest price",
        success: false,
      });
    }

    // 3️⃣ Check user holding
    const holding = await Holding.findOne({
      userId: user.id,
      symbol,
    });

    if (!holding) {
      return res.status(404).json({
        message: "You do not own this stock",
        success: false,
      });
    }

    if (quantity > holding.quantity) {
      return res.status(400).json({
        message: `Not enough shares to sell. You own ${holding.quantity}`,
        success: false,
      });
    }

    // 4️⃣ Calculate sell value
    const sellValue = price * quantity;

    // 5️⃣ Update holding
    if (holding.quantity === quantity) {
      await holding.deleteOne();
    } else {
      holding.quantity -= quantity;
      await holding.save();
    }

    const userBalance = await updateamount(user._id, sellValue, 1);

    await Trade.create({
      userId: user.id,
      symbol,
      price,
      quantity,
      trade: "sell",
    });

    return res.status(200).json({
      message: `Trade completed ${user.name}`,
      success: true,
      balance: userBalance,
    });

  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
const getholding =async(req,res)=>{
try {
    const user=req.user
const allholding=await Holding.find({userId:user.id})
return res.status(200).json({
   message: allholding,
      success: true,
})
} catch (error) {
  console.log(error.message);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
}
}
module.exports = { buytrade, selltrade,getholding };
