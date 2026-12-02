export const selectAllPosts = (state) => state.posts.items;

export const selectIsPostExpanded = (postId) => (state) =>
    state.posts.expandedPostIds.includes(postId);

export const selectEditingPost = (state) => {
    const { items, editingPostId } = state.posts;
    if (!editingPostId) return null;
    return items.find((post) => post.id === editingPostId) || null;
};