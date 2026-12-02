import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    items: [
        {
            id: 'post-initial-1',
            text: 'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.',
            comments: [
                {
                    id: 'comment-initial-1',
                    text: 'Первый комментарий о выше сказанном посте ...',
                },
                {
                    id: 'comment-initial-2',
                    text: 'Второй комментарий о выше сказанном посте ...',
                },
            ],
        },
        {
            id: 'post-initial-2',
            text: 'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.',
            comments: [
                {
                    id: 'comment-initial-3',
                    text: 'Первый комментарий о выше сказанном посте ...',
                },
                {
                    id: 'comment-initial-4',
                    text: 'Второй комментарий о выше сказанном посте ...',
                },
            ],
        },
    ],
    expandedPostIds: ['post-initial-2'],
    editingPostId: null,
};

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        addPost: {
            reducer(state, action) {
                state.items.unshift(action.payload);
            },
            prepare(text) {
                return {
                    payload: {
                        id: nanoid(),
                        text: text.trim(),
                        comments: [],
                    },
                };
            },
        },
        deletePost(state, action) {
            const postId = action.payload;
            state.items = state.items.filter((post) => post.id !== postId);
            state.expandedPostIds = state.expandedPostIds.filter((id) => id !== postId);
            if (state.editingPostId === postId) {
                state.editingPostId = null;
            }
        },
        updatePost(state, action) {
            const { id, text } = action.payload;
            const targetPost = state.items.find((post) => post.id === id);
            if (targetPost) {
                targetPost.text = text.trim();
            }
            state.editingPostId = null;
        },
        toggleComments(state, action) {
            const postId = action.payload;
            const exists = state.expandedPostIds.includes(postId);
            if (exists) {
                state.expandedPostIds = state.expandedPostIds.filter((id) => id !== postId);
            } else {
                state.expandedPostIds.push(postId);
            }
        },
        addComment: {
            reducer(state, action) {
                const { postId, comment } = action.payload;
                const targetPost = state.items.find((post) => post.id === postId);
                if (targetPost) {
                    targetPost.comments.push(comment);
                }
            },
            prepare({ postId, text }) {
                return {
                    payload: {
                        postId,
                        comment: {
                            id: nanoid(),
                            text: text.trim(),
                        },
                    },
                };
            },
        },
        deleteComment(state, action) {
            const { postId, commentId } = action.payload;
            const targetPost = state.items.find((post) => post.id === postId);
            if (targetPost) {
                targetPost.comments = targetPost.comments.filter(
                    (comment) => comment.id !== commentId
                );
            }
        },
        openEditModal(state, action) {
            state.editingPostId = action.payload;
        },
        closeEditModal(state) {
            state.editingPostId = null;
        },
    },
});

export const {
    addPost,
    deletePost,
    updatePost,
    toggleComments,
    addComment,
    deleteComment,
    openEditModal,
    closeEditModal,
} = postsSlice.actions;

export default postsSlice.reducer;