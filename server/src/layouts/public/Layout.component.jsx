import Header from "./Header.component";
import Footer from "./Footer.component";
import { Outlet } from 'react-router-dom';import React from 'react'

function Layout() {
    return (
        <div>
            <Header />
            
            <main>
                    <Outlet />
            </main>

            <Footer />
        </div>
    );
}
export default Layout