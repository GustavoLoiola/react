import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, redirect } from 'react-router'
import { RouterProvider } from 'react-router/dom'

const router = createBrowserRouter([
  {
    {path: '/', loader:()=> redirect("/app")},
    {Component: App,}
  },
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)