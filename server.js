const express= require("express");
const app= express();
require ("dotenv").config();
app.use(express.json());

const userRoute= require("./routes/user");
const connectDB= require("./connect_db");
connectDB();


app.use("/user", userRoute);



app.listen(process.env.Port, (err)=>err?console.log(err):console.log("server is running"));