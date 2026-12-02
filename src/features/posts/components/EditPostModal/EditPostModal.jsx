import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeEditModal, updatePost } from '../../postsSlice';
import { selectEditingPost } from '../../postsSelectors';
import { Button } from '../../../../components/ui/Button/Button';
import styles from './EditPostModal.module.css';

export const EditPostModal = () => {
    const dispatch = useDispatch();
    const editingPost = useSelector(selectEditingPost);
    const [text, setText] = useState('');

    useEffect(() => {
        if (editingPost) {
            setText(editingPost.text);
        }
    }, [editingPost]);

    useEffect(() => {
        if (!editingPost) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                dispatch(closeEditModal());
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [editingPost, dispatch]);

    if (!editingPost) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        dispatch(updatePost({ id: editingPost.id, text }));
    };

    return (
        <div
            className={styles.overlay}
            onClick={() => dispatch(closeEditModal())}
            role="dialog"
            aria-modal="true"
            aria-label="Редактирование поста"
        >
            <form
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleSubmit}
            >
        <textarea
            className={styles.textarea}
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            autoFocus
        />
                <div className={styles.actions}>
                    <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        disabled={!text.trim()}
                    >
                        Подтвердить
                    </Button>
                    <Button
                        variant="danger"
                        size="md"
                        onClick={() => dispatch(closeEditModal())}
                    >
                        Закрыть
                    </Button>
                </div>
            </form>
        </div>
    );
};