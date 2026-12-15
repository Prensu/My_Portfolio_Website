export default {
  devIndicators: false,
  poweredByHeader: false,
  images: { unoptimized: true },
  outputFileTracingIncludes: {
    "/projects": ["./.generated/portfolio.db"],
    "/projects/*": ["./.generated/portfolio.db"],
  },
  experimental: { cpus: 3 },
}
