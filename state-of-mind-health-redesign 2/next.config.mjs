/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { cpus: 1 },
  async redirects() {
    // Legacy Squarespace URL migration map
    const legacy = [
      ["/what-we-do", "/about"],
      ["/location", "/contact"],
      ["/medication-management", "/services/medication-management"],
      ["/consulting", "/services/collaborative-consultation"],
      ["/telepsyche", "/services/telepsychiatry"],
      ["/new-page", "/services/genetic-testing"],
      ["/hormone-testing", "/services/hormonal-laboratory-evaluation"],
      ["/anxiety", "/conditions/anxiety"],
      ["/depression", "/conditions/depression"],
      ["/irritability", "/conditions/irritability-emotional-dysregulation"],
      ["/adhd", "/conditions/adhd"],
      ["/mood-disorders", "/conditions/mood-disorders"],
      ["/ocd", "/conditions/ocd"],
      ["/policies", "/legal/office-policies"],
      ["/hippa-privacy-policy", "/legal/notice-of-privacy-practices"],
      ["/nsabel", "/nechama-keller-sabel"],
      ["/schedule-an-appoinment", "/request-consultation"],
      // Prototype URLs
      ["/intake", "/request-consultation"],
      ["/resources", "/patient-resources"],
      ["/blog", "/patient-resources"],
    ];
    return legacy.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
