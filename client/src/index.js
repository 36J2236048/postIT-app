import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Register from "./Components/Register";
import { store } from "./Store";
import {Provider} from "react-redux";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  //Provider should be in Capital P.
  <Provider store= {store}>
  <React.StrictMode>
    <App/>
  </React.StrictMode>
  </Provider>
);
