import { useState, useEffect } from 'react';
import { ThemeContext } from './ThemeContext.js';

function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');

    function toggleTheme() {
        setTheme((ancien) => (ancien === 'light' ? 'dark' : 'light'));
    }

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export default ThemeProvider;
