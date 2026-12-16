/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/commercial-partnerships",
        destination: "/partnerships",
        permanent: true,
      },
      {
        source: "/gallery",
        destination: "/our-facilities",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/register",
        destination: "/login",
        permanent: true,
      },
      {
        source: "/about-pharmacrop-australian-grown-products-gmp-manufacturing",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/industry",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/margaret-meldrum",
        destination: "/our-team",
        permanent: true,
      },
      {
        source: "/mastermega-content/mastermega-content-megamenu-menuitem",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
