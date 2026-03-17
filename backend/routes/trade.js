const express= require('express')
const route=express.Router()
const {buytrade, selltrade,getholding}=require('../controllers/trade')
const { authvarify } = require('../middleware/auth')
route.post('/buy',authvarify,buytrade)
route.post('/sell',authvarify,selltrade)
route.get('/getholding',authvarify,getholding)
module.exports=route