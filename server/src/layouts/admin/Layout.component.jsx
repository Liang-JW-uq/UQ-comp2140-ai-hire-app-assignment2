
import { Outlet } from 'react-router-dom';
// import { useTheme } from '../../contexts/ThemeContext';

import Header from './Header.component';
import Footer from './Footer.component';

export default function Layout() {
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
