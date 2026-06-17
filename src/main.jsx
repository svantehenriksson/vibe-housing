import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"

// This puts the App component into the HTML page.
// The page has a div with id="root", and React fills it.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)