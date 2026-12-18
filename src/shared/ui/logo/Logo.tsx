import Image from 'next/image';
import { logoImage } from '@/shared/assets';
import styles from './Logo.module.scss';

export function Logo() {
	return (
		<div className={styles.logo}>
			<Image src={logoImage} alt="" className={styles.image} sizes="300px" preload />
			<h1 className={styles.title}>DrawGuess.io</h1>
		</div>
	);
}
