const withMDX = require("@next/mdx")({
  extension: /\.mdx?$/,
});

module.exports = withMDX({
  pageExtensions: ["ts", "tsx", "mdx"],
  // Os posts são lidos do disco em rotas dinâmicas (home e /blog): garante
  // que a pasta vá junto no pacote das funções na Vercel.
  outputFileTracingIncludes: {
    "/*": ["./content/posts/**/*"],
  },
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
