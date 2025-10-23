import React from 'react';

import { createBrowserRouter } from "react-router";

import RootLayout from '../Layout/RootLayout';
import Home from '../Components/Home/Home';
import ToyDetails from '../Components/ToyDetails/ToyDetails ';
import AuthLayout from '../Layout/AuthLayout';
import SignUp from '../Components/Auth/SignUp/SignUp';
import Login from '../Components/Auth/Login/Login';
import MyProfile from '../Components/MyProfile/MyProfile';


const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch("/Toy.json"),
            },
            {
                path: "/myprofile",
                Component: MyProfile
            },
            {
                path: "/toys/:id",
                element: <ToyDetails></ToyDetails>,
                loader: () => fetch("/Toy.json"),
            }
        ]




    },
    {
        path: "login",
        Component: Login
    },
    {
        path: "signup",
        Component: SignUp
    },
]);

export default router;