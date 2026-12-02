import { useSelector } from 'react-redux';
import { selectAllPosts } from '../../postsSelectors';
import { PostItem } from '../PostItem/PostItem';
import styles from './PostList.module.css';

export const PostList = () => {
    const posts = useSelector(selectAllPosts);

    if (posts.length === 0) {
        return (
            <div className={styles.empty}>
                Постов пока нет. Добавьте первый пост выше!
            </div>
        );
    }

    return (
        <section className={styles.list} aria-label="Список постов">
            {posts.map((post) => (
                <PostItem key={post.id} post={post} />
            ))}
        </section>
    );
};