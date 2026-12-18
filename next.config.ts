import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,

	async rewrites() {
		return [
			{
				source: '/api/v1/:path*',
				destination: `${process.env.API_URL}/api/v1/:path*`,
			},
		];
	},
};

export default nextConfig;
