/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cho trình duyệt giữ ảnh và nhạc trong bộ nhớ đệm, cuộn lại / mở lại không phải tải lại
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=604800" }];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/sound.mp3", headers: cache },
    ];
  },
};

export default nextConfig;