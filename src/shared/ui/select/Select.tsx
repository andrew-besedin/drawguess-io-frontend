import { useId } from 'react';
import styles from './Select.module.scss';

export interface SelectOption {
	value: string;
	label: string;
}

interface SelectProps {
	label: string;
	options: SelectOption[];
	value: string;
	onChange: (value: string) => void;
	disabled?: boolean;
}

export function Select({ label, options, value, onChange, disabled }: SelectProps) {
	const id = useId();

	return (
		<div className={styles.field}>
			<label htmlFor={id} className={styles.label}>
				{label}
			</label>
			<select
				id={id}
				className={styles.select}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				disabled={disabled}
			>
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
}
