import express from 'express'
import Usersmodel from '../models/Usersmodel.js';
import bcrypt from "bcrypt"
import Productmodel from '../models/Productmodel.js'
const router = express.Router()


router.get("/login" , (req, res) =>{
    res.status(200).json({message : "hiiii"})
})

router.post("/signup", async (req, res) => {
  try {
    // SAFE BODY
    const {name, email, password } = req.body ?? {};


    
    // VALIDATION
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const salt =await bcrypt.genSalt(8)
    const hashPassword =await bcrypt.hash(password, salt)

    const user = await Usersmodel.create({
      name,
      email,
      password : hashPassword
    });

    res.status(200).json({
      message: "User successfully signed up",
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/priceset",async (req, res)=>{
    const { minPrice, maxPrice } = req.query
    try{
      const query ={}
      if(minPrice || maxPrice){
        
        query.new_price = {}

        if (minPrice) query.new_price.$gte = Number(minPrice);
        if (maxPrice) query.new_price.$lte = Number(maxPrice); 
      }
      const product = await Productmodel.find(query)

      res.status(200).json(product)
    }catch(err){
      res.status(404).json("server error")
    }
})

 export default router