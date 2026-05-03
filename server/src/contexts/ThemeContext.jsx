import React, { createContext, useState, useContext, useEffect } from 'react';


/**
 * 
 * https://www.geeksforgeeks.org/reactjs/create-a-context-provider-for-theming-using-react-hooks/
 * https://medium.com/@ignatovich.dm/react-19-state-management-with-improved-context-api-82bba332bb69
 * 
*/


// 1. Create the Context
const ThemeContext = createContext(null);


// 2. Create the Provider component
// This component will wrap your app and provide the theme context to all child components
// will create a <ThemeProvider> component
// used in the App.jsx to wrap the RouterProvider
export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("dark");

    const toggleTheme = () => {
        setTheme((t) => (t === "light" ? "dark" : "light"));
    };

    // totally replace the document.body class upon switch of theme
    useEffect(() => {
        document.body.setAttribute("data-bs-theme",theme)
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};


// 3. Create a custom hook to consume the context for other child components to access / toggle
// now reverted to using bootstrap theme
export const useTheme = () => {
    return useContext(ThemeContext);
};