import { InputHTMLAttributes, useId } from 'react';
import styles from './Input.module.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label: string;
	error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
	const id = useId();
	const errorId = `${id}-error`;

	return (
		<div className={`${styles.field} ${className ?? ''}`}>
			<label htmlFor={id} className={styles.label}>
				{label}
			</label>
			<input
				id={id}
				className={`${styles.input} ${error ? styles.invalid : ''}`}
				aria-invalid={Boolean(error)}
				aria-describedby={error ? errorId : undefined}
				{...props}
			/>
			{error && (
				<p id={errorId} className={styles.error}>
					{error}
				</p>
			)}
		</div>
	);
}
