import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from './components/home.jsx'
import Login from './components/login.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';


const router=createBrowserRouter([
  { path:"/",
    element :<App/>,
    children: [
      {
        path: "",
        element: <Home/>

      },
      {
        path : "login",
        element : <Login/>
      }

    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="525047270767-h97k0o2cr1k900c83p6jg35tr3kee9gf.apps.googleusercontent.com" >
    <RouterProvider router={router}/>
    </GoogleOAuthProvider>
  </StrictMode>,
)
