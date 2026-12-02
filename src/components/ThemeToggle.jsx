import useTheme from '../hooks/useTheme.js';

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button type="button" className="btn" aria-pressed={theme === 'dark'} onClick={toggleTheme}>
            Mode sombre
        </button>
    );
}

export default ThemeToggle;
