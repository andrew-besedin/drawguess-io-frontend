module.exports = {
	extends: ['jejolare/frontend'],

	settings: {
		'import/resolver': {
			typescript: {
				project: './tsconfig.json',
			},
		},
	},
};
