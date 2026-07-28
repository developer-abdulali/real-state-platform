import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/authContext.jsx";
import { ChatProvider } from "./context/chatContext.jsx";
import axios from "axios";
import "./index.css";

axios.defaults.timeout = 20000;

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    if (!config || (error.code !== "ERR_NETWORK" && error.code !== "ECONNABORTED")) {
      return Promise.reject(error);
    }
    if (!config._retryCount) config._retryCount = 0;
    if (config._retryCount < 2 && config.method?.toLowerCase() === "get") {
      config._retryCount += 1;
      await new Promise((r) => setTimeout(r, 1500));
      return axios(config);
    }
    return Promise.reject(error);
  },
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ChatProvider>
          <App />
        </ChatProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
