const users = require("../../models/users");

const YahooFinance = require("yahoo-finance2").default;
const yahooFinance = new YahooFinance({
  suppressNotices: ['yahooSurvey']
});
const getdata = async (symbol) => {
  try {

    const data = await yahooFinance.quote(symbol);

    return data;

  } catch (error) {
    console.log(error.message);
  }
};

const getBalance=async(email)=>{
  
const userBalance=await users.findOne({email})

return userBalance
}

module.exports = { getdata ,getBalance};