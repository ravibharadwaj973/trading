const express =require("express")
const route=express.Router()
const {login,register,logout,getme,updateBalance}=require('../controllers/user')
const { authvarify } = require("../middleware/auth")


route.post('/login',login)
route.post('/register',register)
route.delete('/logout',logout)
route.get('/me',authvarify,getme)
route.patch('/updateB',authvarify,updateBalance)

module.exports=route;