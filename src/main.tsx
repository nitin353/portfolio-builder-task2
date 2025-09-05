import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App";
import TemplateSelect from "./pages/TemplateSelect";
import Create from "./pages/Create";
import List from "./pages/List";
import PortfolioPage from "./pages/PortfolioPage";

const router = createBrowserRouter([
  { path: "/", element: <App />, children: [
    { index: true, element: <TemplateSelect /> },
    { path: "create", element: <Create /> },
    { path: "professionals", element: <List /> },
    { path: "portfolio/:id", element: <PortfolioPage /> },
  ]}
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><RouterProvider router={router} /></React.StrictMode>
);
