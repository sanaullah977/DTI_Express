import { createBrowserRouter } from "react-router";
import Layout from "../layouts/Home/Layout";
import Home from "../Pages/Home/Home";


export const router = createBrowserRouter([
  {
    path: "/",
    Component:Layout,
    children:[
      {
        index:true,
        element:<Home></Home>
      },
    ]
  },
]);