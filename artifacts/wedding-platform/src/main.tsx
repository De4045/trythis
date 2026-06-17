import { createRoot } from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <GoogleOAuthProvider clientId="878330795626-rvn8d4timbbcj8ljmdc74tl42brf87gk.apps.googleusercontent.com">
  <App />
</GoogleOAuthProvider>
);