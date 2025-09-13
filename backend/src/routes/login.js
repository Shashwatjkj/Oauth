import { Router } from "express";
import {google} from "googleapis"
import axios from "axios"
import dotenv from "dotenv"

const router=Router();
dotenv.config();

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

let oauth2Client = new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET, 
);



async function getUserInfo(accessToken) {
  try {
    const res = await axios.get(
              
          );
           return res.data;
  } catch (error) {
    console.log("error in data fetching ")
    
  }
 
}

router.get("/google",async(req,res)=>{

    try {
        res.send(process.env.GOOGLE_CLIENT_ID)
        console.log(oauth2Client);
        const codes =req.query.code
        const {tokens}= await oauth2Client.getToken(codes);
        oauth2Client.setCredentials(tokens);

        
    
        const userData = await getUserInfo(tokens.access_token);

        console.log(userData);
        console.log(tokens);
        res.status(200).json({ user: userData});
    } catch (error) {
        console.log("error in this part");
        console.log(error)
    }
})

export default router;