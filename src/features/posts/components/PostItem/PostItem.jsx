import { useDispatch, useSelector } from 'react-redux';
import { deletePost, openEditModal, toggleComments } from '../../postsSlice';
import { selectIsPostExpanded } from '../../postsSelectors';
import { Button } from '../../../../components/ui/Button/Button';
import { CommentSection } from '../CommentSection/CommentSection';
import styles from './PostItem.module.css';

export const PostItem = ({ post }) => {
    const dispatch = useDispatch();
    const isExpanded = useSelector(selectIsPostExpanded(post.id));

    return (
        <article className={styles.card}>
            <p className={styles.text}>{post.text}</p>

            <hr className={styles.divider} />

            {!isExpanded ? (
                <div className={styles.footer}>
                    <div className={styles.commentsInfo}>
                        <Button
                            variant="primary"
                            size="md"
                            onClick={() => dispatch(toggleComments(post.id))}
                        >
                            Комментарии
                        </Button>
                        <span className={styles.count}>
              Количество комментариев - {post.comments.length}
            </span>
                    </div>

                    <div className={styles.actions}>
                        <Button
                            variant="primary"
                            size="md"
                            onClick={() => dispatch(openEditModal(post.id))}
                        >
                            Изменить
                        </Button>
                        <Button
                            variant="danger"
                            size="md"
                            onClick={() => dispatch(deletePost(post.id))}
                        >
                            Удалить
                        </Button>
                    </div>
                </div>
            ) : (
                <CommentSection postId={post.id} comments={post.comments} />
            )}
        </article>
    );
};