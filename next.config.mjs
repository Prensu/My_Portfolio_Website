export default {
  devIndicators: false,
  poweredByHeader: false,
  images: { unoptimized: true },
  outputFileTracingIncludes: {
    "/": ["./.generated/portfolio.db"],
    "/projects/*": ["./.generated/portfolio.db"],
  },
  experimental: { cpus: 3 },
}
