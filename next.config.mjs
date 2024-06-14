/** @type {import('next').NextConfig} */
const nextConfig = {};
    transpilePackages: ['@mui/x-charts']

    webpack: (config, { isServer }) => {
        // Configure the alias
        config.resolve.alias['@'] = path.resolve(__dirname);
    
        // You can also add other custom configurations here
        return config;
    }
export default nextConfig;
