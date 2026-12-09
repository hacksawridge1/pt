import { createRoot } from "react-dom/client"

import { RouterProvider } from "react-router"

import { router } from "./routes/"

import "./styles/main.css"

let root = document.getElementById("root")

createRoot(root).render(<RouterProvider router={router} />)
