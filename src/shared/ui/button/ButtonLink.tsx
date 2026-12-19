import Link from 'next/link';
import { ComponentProps } from 'react';
import styles from './Button.module.scss';

export function ButtonLink({ className, ...props }: ComponentProps<typeof Link>) {
	return <Link className={`${styles.button} ${className ?? ''}`} {...props} />;
}
