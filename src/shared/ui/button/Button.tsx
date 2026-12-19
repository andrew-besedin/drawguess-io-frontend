import { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: 'primary' | 'secondary';
}

export function Button({ type = 'button', variant = 'primary', className, ...props }: ButtonProps) {
	return (
		<button
			type={type}
			className={`${styles.button} ${variant === 'secondary' ? styles.secondary : ''} ${className ?? ''}`}
			{...props}
		/>
	);
}
