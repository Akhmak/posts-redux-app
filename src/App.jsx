import { AddPostForm } from './features/posts/components/AddPostForm/AddPostForm';
import { PostList } from './features/posts/components/PostList/PostList';
import { EditPostModal } from './features/posts/components/EditPostModal/EditPostModal';

export const App = () => {
  return (
      <main className="app-container">
        <AddPostForm />
        <PostList />
        <EditPostModal />
      </main>
  );
};