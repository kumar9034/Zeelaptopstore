import express from "express"
import cors from "cors"
import router from "./Router/User.js"
import Product from "./Router/Productdetail.js"
const app = express()
const port = process.env.PORT || 5000



app.use(express.json())
app.use(cors(
    {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    }
));
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res)=>{
 res.send("hiii")
})
app.use("/user",  router )
app.use("/addmin",  Product )


app.listen( port, ()=>{
    console.log(`Server running on port ${port}`)
})
