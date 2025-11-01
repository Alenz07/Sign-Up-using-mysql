const user = require("../models/users")
const users = require("../models/users")

postData=async(req,res)=>{
    try {
        const {name,email,password} = req.body
        const posting = await users.create({
             name:name,email:email,password:password
        })
        res.json("info added")
    } catch (error) {
       res.status(400).json(error)
    }
}

module.exports  = postData