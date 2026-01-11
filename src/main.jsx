import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { LoginProvider } from "./context/LoginContext.jsx";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LoginProvider>
        <QueryClientProvider client={queryClient}>
          <App />
        </ QueryClientProvider>
      </LoginProvider>
    </BrowserRouter>
  </React.StrictMode>
);

