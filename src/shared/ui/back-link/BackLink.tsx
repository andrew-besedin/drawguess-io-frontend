import Image from 'next/image';
import Link from 'next/link';
import { backImage } from '@/shared/assets';
import styles from './BackLink.module.scss';

interface BackLinkProps {
	href: string;
	label: string;
}

export function BackLink({ href, label }: BackLinkProps) {
	return (
		<Link href={href} className={styles.link} aria-label={label} title={label}>
			<Image src={backImage} alt="" className={styles.image} />
		</Link>
	);
}
