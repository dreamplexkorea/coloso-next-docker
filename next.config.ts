import type { NextConfig } from "next";
import productRedirects from "./scripts/curriculum/redirects.json";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.day1company.io" },
      { protocol: "https", hostname: "cdn.coloso.co.kr" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    // 옛 상세페이지 주소 → 새 elem-*/mid-* 주소 (generate-products.mjs 가 생성)
    return productRedirects;
  },
  turbopack: {},
};

export default nextConfig;
