import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost } from '../../postsSlice';
import { Button } from '../../../../components/ui/Button/Button';
import styles from './AddPostForm.module.css';

export const AddPostForm = () => {
    const [text, setText] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        dispatch(addPost(text));
        setText('');
    };

    return (
        <form className={styles.card} onSubmit={handleSubmit}>
            <input
                type="text"
                className={styles.input}
                placeholder="Новый пост ..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Текст нового поста"
            />
            <Button type="submit" variant="primary" size="lg" className={styles.submitBtn}>
                Добавить
            </Button>
        </form>
    );
};