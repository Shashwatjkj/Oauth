import { GoogleLogin } from "@react-oauth/google"
import axios from "axios"

export  default function Login(){
    async function handelSuccess(respo) {
        try {
            console.log(respo)
            const {credential}=respo
            const response = await axios.get(`http://localhost:8080/login/google?code=${credential}`);
            console.log(response);
        }
        catch (error) {
                console.error(error);}
            }

   
    return( <>
            <h1>Login</h1>
            <GoogleLogin onSuccess={handelSuccess}
            onError={() => {
            console.log('Login Failed'); }}/>
            
      </>  
    )
}
