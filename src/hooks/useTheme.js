import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext.js';

function useTheme() {
    const contexte = useContext(ThemeContext);

    if (contexte === undefined) {
        throw new Error('useTheme doit être utilisé dans ThemeProvider');
    }

    return contexte;
}

export default useTheme;
