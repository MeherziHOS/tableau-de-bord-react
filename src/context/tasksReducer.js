import taches from '../data/taches.js';

// État initial
export const initialState = {
    tasks: taches,
    filter: 'all',
    nextId: 6,
};

// Logique de modification des tâches
export function tasksReducer(state, action) {
    switch (action.type) {
        case 'AJOUTER':
            return {
                ...state,
                tasks: [
                    ...state.tasks,
                    {
                        id: state.nextId,
                        titre: action.payload.titre,
                        description: action.payload.description ?? '',
                        done: false,
                    },
                ],
                nextId: state.nextId + 1,
            };

        case 'SUPPRIMER':
            return {
                ...state,
                tasks: state.tasks.filter((t) => t.id !== action.payload),
            };

        case 'COMPLETER':
            return {
                ...state,
                tasks: state.tasks.map((t) =>
                    t.id === action.payload ? { ...t, done: !t.done } : t,
                ),
            };

        case 'FILTRER':
            return {
                ...state,
                filter: action.payload,
            };

        default:
            return state;
    }
}
