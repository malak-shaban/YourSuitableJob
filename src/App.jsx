import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Pages/Layout';
import Home from './Pages/Home';
import About from './Pages/About';
import AllJops from './Pages/AllJobs';
import SingleJob from './Pages/SingleJob';
import Contact from './Pages/Contact';

let x = createBrowserRouter([
  {
    path: "", element: < Layout />, children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "allJobs", element: <AllJops /> },
      {  path: '/job/:id', element: <SingleJob /> },
      {  path: "contact", element: <Contact /> },
    ]
  }

])


export default function App() {
  return (
    <>
      <RouterProvider router={x}></RouterProvider>
    </>
  )
}

