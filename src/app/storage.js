const STORAGE_KEY = 'posts_redux_app_v1';

export const loadState = () => {
    try {
        const serializedState = localStorage.getItem(STORAGE_KEY);
        if (!serializedState) return undefined;
        return JSON.parse(serializedState);
    } catch {
        return undefined;
    }
};

export const saveState = (state) => {
    try {
        const serializedState = JSON.stringify({
            posts: {
                items: state.posts.items,
                expandedPostIds: state.posts.expandedPostIds,
                editingPostId: null,
            },
        });
        localStorage.setItem(STORAGE_KEY, serializedState);
    } catch {
        // Игнорируем ошибки квоты/приватного режима
    }
};