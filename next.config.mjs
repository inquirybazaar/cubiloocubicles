/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      {
        // Old misspelled Pune link that was already published.
        source: "/toilet-partitions-manufa%20cturer-in-pune",
        destination: "/toilet-partitions-manufacturer-in-pune",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
