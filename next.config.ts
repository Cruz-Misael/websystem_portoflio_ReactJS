const withMDX = require("@next/mdx")({
  extension: /\.mdx?$/,
});

module.exports = withMDX({
  pageExtensions: ["ts", "tsx", "mdx"],
  // Compatibilidade: a área restrita agora vive em /configuracoes.
  async redirects() {
    return [
      { source: "/admin", destination: "/configuracoes", permanent: true },
      {
        source: "/admin/:path*",
        destination: "/configuracoes/:path*",
        permanent: true,
      },
    ];
  },
});
