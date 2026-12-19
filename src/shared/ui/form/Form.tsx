import { FormHTMLAttributes, HTMLAttributes } from 'react';
import styles from './Form.module.scss';

export function Form({ className, ...props }: FormHTMLAttributes<HTMLFormElement>) {
	return <form className={`${styles.form} ${className ?? ''}`} noValidate {...props} />;
}

export function FormError({ children }: { children: string | null | undefined }) {
	if (!children) {
		return null;
	}

	return (
		<p className={styles.error} role="alert">
			{children}
		</p>
	);
}

export function FormFooter({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
	return <p className={`${styles.footer} ${className ?? ''}`} {...props} />;
}
