import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors(
  { origin: "*",
    credentials: true}
));
app.use(express.json());

import lgrout from "./routes/login.js"

app.use("/login",lgrout)

app.get("/",(req,res)=>{
    res.send("server is running")
})

app.listen(PORT, () => {console.log(`Server is running on port ${PORT}`)
   console.log(process.env.GOOGLE_CLIENT_ID)
  console.log(process.env.GOOGLE_CLIENT_SECRET)}
  );