import styles from './Divider.module.scss';

export function Divider({ children }: { children: string }) {
	return <p className={styles.divider}>{children}</p>;
}
