import React from 'react'
import ReactDOM from 'react-dom/client'
import App from "./App.tsx";
import "./index.css";
import { Auth0ProviderWithNavigate } from "./contexts/Auth0ProviderWithNavigate.tsx";
import { Provider } from "react-redux";
import store from "./store/store";


// Discard legacy persisted credentials. The SDK manages its own in-memory cache.
try { localStorage.removeItem("access_token"); } catch { /* Storage may be disabled. */ }

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <Auth0ProviderWithNavigate>
        <App />
      </Auth0ProviderWithNavigate>
    </Provider>
  </React.StrictMode>
);


