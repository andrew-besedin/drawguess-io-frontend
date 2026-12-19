import { HTMLAttributes } from 'react';
import styles from './Card.module.scss';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
	return <div className={`${styles.card} ${className ?? ''}`} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
	return <p className={`${styles.title} ${className ?? ''}`} {...props} />;
}
