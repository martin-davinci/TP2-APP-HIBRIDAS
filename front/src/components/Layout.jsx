import React from 'react'
import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import { Bounce, ToastContainer } from "react-toastify"

export default function Layout() {
    return (
        <div className='container-fluid d-flex flex-column min-vh-100 p-0'>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <Navbar />
            <main className='flex-grow-1'>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}