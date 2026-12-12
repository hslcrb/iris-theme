import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
    poweredByHeader: false,
    typescript: {
        ignoreBuildErrors: process.env.IRIS_PUBLISH_WITHOUT_CHECKS === "1",
    },
};

export default nextConfig;
