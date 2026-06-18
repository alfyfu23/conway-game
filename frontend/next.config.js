/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000";

const nextConfig = {
    output: 'standalone',
    // Disabled to avoid useEffect firing twice in development
    reactStrictMode: false,

    async rewrites() {
        return [{
            // Proxy /api/* requests to the backend, stripping the /api prefix.
            source: "/api/:path*",
            destination: `${BACKEND_URL}/:path*`,
        }];
    }
};

// eslint-disable-next-line no-undef
module.exports = nextConfig;
