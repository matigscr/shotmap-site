/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Keep old bookmarks pointed at the same documents as the policy pages.
    return [
      { source: "/legal/shotmap-terms.docx", destination: "/legal/shotmap-studio-terms-of-service.pdf", permanent: false },
      { source: "/legal/shotmap-privacy.docx", destination: "/legal/shotmap-studio-privacy-policy.pdf", permanent: false },
      { source: "/legal/shotmap-refund.docx", destination: "/legal/shotmap-studio-refund-policy.pdf", permanent: false },
      { source: "/legal/shotmap-eula.docx", destination: "/legal/shotmap-studio-desktop-eula.pdf", permanent: false },
    ];
  }
};

export default nextConfig;
