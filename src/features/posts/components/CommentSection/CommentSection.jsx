import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addComment, deleteComment, toggleComments } from '../../postsSlice';
import { Button } from '../../../../components/ui/Button/Button';
import styles from './CommentSection.module.css';

export const CommentSection = ({ postId, comments }) => {
    const [commentText, setCommentText] = useState('');
    const dispatch = useDispatch();

    const handleAddComment = (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        dispatch(addComment({ postId, text: commentText }));
        setCommentText('');
    };

    const handleDeleteComment = (commentId) => {
        dispatch(deleteComment({ postId, commentId }));
    };

    const handleHide = () => {
        dispatch(toggleComments(postId));
    };

    return (
        <div className={styles.wrapper}>
            <form className={styles.form} onSubmit={handleAddComment}>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Новый комментарий ..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    aria-label="Новый комментарий"
                />
                <Button type="submit" variant="primary" size="md" className={styles.addBtn}>
                    Добавить
                </Button>
            </form>

            {comments.length > 0 && (
                <ul className={styles.list}>
                    {comments.map((comment) => (
                        <li key={comment.id} className={styles.commentRow}>
                            <div className={styles.commentBox}>{comment.text}</div>
                            <Button
                                variant="danger"
                                size="md"
                                onClick={() => handleDeleteComment(comment.id)}
                                className={styles.deleteBtn}
                            >
                                Удалить
                            </Button>
                        </li>
                    ))}
                </ul>
            )}

            <div className={styles.hideRow}>
                <Button variant="primary" size="md" onClick={handleHide}>
                    Спрятать
                </Button>
            </div>
        </div>
    );
};