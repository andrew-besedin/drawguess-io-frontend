module.exports = {
	extends: ['jejolare/frontend'],

	overrides: [
		{
			files: ['app/**/*.{ts,tsx}'],
			rules: {
				'no-restricted-exports': 'off',
			},
		},
	],

	settings: {
		'import/resolver': {
			typescript: {
				project: './tsconfig.json',
			},
		},
	},
};
