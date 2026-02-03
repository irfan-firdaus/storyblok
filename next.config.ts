import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    turbopack: {
        rules: {
            '*.svg': {
                loaders: [
                    {
                        loader: '@svgr/webpack',
                        options: {
                            svgoConfig: {
                                plugins: [
                                    {
                                        name: 'preset-default',
                                        params: {
                                            overrides: {
                                                removeViewBox: false,
                                            },
                                        },
                                    },
                                    {
                                        name: 'convertColors',
                                        params: {
                                            currentColor: true,
                                        },
                                    },
                                ],
                            },
                        },
                    },
                ],
                as: '*.js',
            },
        },
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'a.storyblok.com',
            },
        ],
    },
}

export default nextConfig
