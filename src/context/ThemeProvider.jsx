import { useEffect } from 'react';
import { ThemeContext } from './ThemeContext.js';
import useLocalStorage from '../hooks/useLocalStorage.js';

function ThemeProvider({ children }) {
    const [theme, setTheme] = useLocalStorage('theme', 'light');

    function toggleTheme() {
        setTheme((ancien) => (ancien === 'light' ? 'dark' : 'light'));
    }

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export default ThemeProvider;
