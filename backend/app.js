require("dotenv").config()
const express = require("express")
const app = express();
const port = 8080;
const cors = require("cors");

app.use(cors({origin : process.env.CORS_ORIGIN}))
app.use(express.json());

const connectDb = require("./config/db.config")
const productRouter = require("./routes/product.js")

connectDb(process.env.MONGO_DB_URL)

app.get("/", (req, res)=>{
    res.send("home")
});

app.use("/products", productRouter)

app.listen(port, ()=>{
    console.log("Server is Listening to Port : ", port)
})