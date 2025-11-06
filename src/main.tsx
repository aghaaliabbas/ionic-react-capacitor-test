import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./redux/store";
import { setOnlineStatus } from "./redux/reducers/weatherReducer";
import { isOnline } from "./utils/helpers";

const setupNetworkListener = () => {
  const updateOnlineStatus = () => {
    store.dispatch(setOnlineStatus(isOnline()));
  };

  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);

  updateOnlineStatus();
};

const container = document.getElementById("root");
const root = createRoot(container!);

setupNetworkListener();

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
