import styles from './Checkbox.module.scss';

interface CheckboxProps {
	label: string;
	checked: boolean;
	onChange: (checked: boolean) => void;
	disabled?: boolean;
}

export function Checkbox({ label, checked, onChange, disabled }: CheckboxProps) {
	return (
		<label className={styles.field}>
			<input
				type="checkbox"
				className={styles.checkbox}
				checked={checked}
				onChange={(event) => onChange(event.target.checked)}
				disabled={disabled}
			/>
			{label}
		</label>
	);
}
