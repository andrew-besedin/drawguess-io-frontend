import Link from 'next/link';
import { ComponentProps } from 'react';
import styles from './TextLink.module.scss';

export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
	return <Link className={`${styles.link} ${className ?? ''}`} {...props} />;
}
