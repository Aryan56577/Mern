import React from "react";
import 'antd/dist/reset.css';
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import CartContext from "./Context/Cartprovide";

import {GoogleOAuthProvider} from "@react-oauth/google"

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId="212560033739-7hooupjcdviaom0tcbd9hhj88sh7b4a1.apps.googleusercontent.com">
  <CartContext>
  <BrowserRouter>
  
    <App />
   
  </BrowserRouter>
  </CartContext>
  </GoogleOAuthProvider>
);
