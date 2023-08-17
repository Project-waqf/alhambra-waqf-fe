import React from "react";
import ReactDOM from "react-dom/client";
import App from "../src/routes/index";
import "../src/styles/main.scss";
import { SWRConfig } from "swr";
import axios from "axios";
import { HelmetProvider } from "react-helmet-async";

const fetcher = (url) => axios.get(url).then((res) => res.data);
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <SWRConfig
        value={{
          fetcher,
          onError: (err) => {
            console.error(err);
          },
        }}
      >
        <App />
      </SWRConfig>
    </HelmetProvider>
  </React.StrictMode>,
);
