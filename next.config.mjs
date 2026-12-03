// The rooms were renamed and moved under /rewards; keep the old links alive.
const OLD_LINKS = [
  { source: "/about", destination: "/academy", permanent: true },
  { source: "/academy/teachings", destination: "/rewards/class-room", permanent: true },
  { source: "/academy/discovery", destination: "/rewards/dressing-room", permanent: true },
  { source: "/academy/table", destination: "/rewards/round-table", permanent: true },
  { source: "/donate/reward", destination: "/donate", permanent: false },
  { source: "/donate/payment", destination: "/donate", permanent: false },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Each old address also works with /nl in front of it.
    return OLD_LINKS.flatMap((r) => [
      r,
      { ...r, source: `/nl${r.source}`, destination: `/nl${r.destination}` },
    ]);
  },
};

export default nextConfig;
