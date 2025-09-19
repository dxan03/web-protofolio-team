import express, { json } from 'express';
import { connectDB } from './src/configs/connection.js';
import route from "./src/routers/api.js";
import cors from "cors";


//masukakn express
const app = express();
//jalankan koneksi ke mongodb
connectDB();
//jemabatan untuk fe dan be 
app.use(cors())
//port yang digunakan 
const port = 5000;
//ubah  dengan midelware bawaan express ke sting json 
app.use(express.json)

app.use("/api", route)
app.listen(port, () => {

    console.log(`server is runing in : ${port}`)

})
