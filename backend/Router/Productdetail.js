import express from "express"
import Productmodel from "../models/Productmodel.js";
import upload from "../config/multer.js";

const router = express.Router()

router.post("/productdetail", upload.single("image"), async (req, res) => {

  try {
    const { name, old_price, new_price, processor, storage,
            graphics, screen_size, touch_screen, battery, RAM, brand } = req.body;
            console.log(req.body)
            console.log("FILE:", req.file);

    const image = req.file?.path;

    if (!image) {
      return res.status(400).json({ message: "Image is required" });
    }

    if (!name || !old_price || !new_price || !processor || !storage ||
        !graphics || !screen_size || !touch_screen || !battery || !RAM || !brand) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 🔥 IMPORTANT — object send karna hai
    await Productmodel.createProduct({
      name,
      brand,
      old_price,
      new_price,
      processor,
      storage,
      graphics,
      screen_size,
      touch_screen,
      battery,
      RAM,   // model me data.RAM use ho raha
      image
    });

    res.status(200).json({ message: "Product details added successfully" });

  } catch (err) {
    console.log(err); // error hide mat karo
    res.status(500).json({ message: err.message });
  }

});

router.get('/product/:id', async (req, res) => {
    const { id } = req.params

    try {
        const product = await Productmodel.findById(id)
        res.status(200).json(product)
    } catch (err) {
        res.status(500).json({ message: "Server Error" })
    }
})

router.get('/allproduct', async (req, res) => {
    try {
        const product = await Productmodel.find()
        res.status(200).json(product)
    } catch (err) {
        res.status(500).json({ message: "Server Error" })
    }
})

router.get('/search', async (req, res) => {
    const { q } = req.query
    try {
        const products = await Productmodel.find({
            $or: [
                { name: { $regex: q, $options: 'i' } },
                { brand: { $regex: q, $options: 'i' } },
                { processor: { $regex: q, $options: 'i' } },
                { new_price: Number(q) || 0 }
            ]
        })
        res.status(200).json({ products })
    } catch (err) {
        res.status(500).json({ message: "Server Error" })
    }
})
export default router