/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000";

const nextConfig = {
    output: 'standalone',
    // 关闭以避免开发模式下 useEffect 重复触发
    reactStrictMode: false,

    async rewrites() {
        return [{
            // 将 /api/* 请求代理到后端，并去除 /api 前缀
            source: "/api/:path*",
            destination: `${BACKEND_URL}/:path*`,
        }];
    }
};

// eslint-disable-next-line no-undef
module.exports = nextConfig;
