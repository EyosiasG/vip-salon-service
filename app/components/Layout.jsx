import React from 'react';

const Layout = ({ children }) => {
    return (
        <div>
            <header>
                <img src="/path/to/logo.png" alt="Ministry of Foreign Affairs Logo" style={{ display: 'block', margin: '0 auto' }} />
                <h1 style={{ textAlign: 'center' }}>Federal Democratic Republic of Ethiopia – Ministry of Foreign Affairs VIP Salon Service Request Form</h1>
            </header>
            <main>{children}</main>
            <footer>
                <p style={{ textAlign: 'center' }}>© {new Date().getFullYear()} Ministry of Foreign Affairs</p>
            </footer>
        </div>
    );
};

export default Layout;