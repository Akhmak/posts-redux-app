import styles from './Button.module.css';

export const Button = ({
                           children,
                           variant = 'primary',
                           size = 'md',
                           type = 'button',
                           className = '',
                           ...props
                       }) => {
    const classes = [
        styles.button,
        styles[variant],
        styles[size],
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button type={type} className={classes} {...props}>
            {children}
        </button>
    );
};