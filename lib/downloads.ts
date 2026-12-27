export type DownloadCategory = "app" | "sample" | "legal";

export type DownloadAsset = {
  slug: string;
  title: string;
  description: string;
  filename: string;
  publicPath: string | null;
  externalUrl?: string;
  contentType: string;
  category: DownloadCategory;
  available: boolean;
  version?: string;
  sizeLabel?: string;
  checksum?: string;
};

export const downloads: DownloadAsset[] = [
  {
    slug: "mac-app",
    title: "Shotmap Studio for Mac",
    description: "Download the universal macOS app for Intel and Apple Silicon. Activation happens inside the app with a valid license.",
    filename: "Shotmap-Studio-1.3.2.dmg",
    publicPath: "/downloads/Shotmap-Studio-1.3.2.dmg",
    contentType: "application/x-apple-diskimage",
    category: "app",
    available: true,
    version: "v1.3.2",
    sizeLabel: "28 MB universal",
    checksum: "09c2aedab2fb337641571a195505e78e0d5ec495bca70f89a8ab128c33fec474"
  },
  {
    slug: "sample-export",
    title: "Sample Export PDF",
    description: "A crew-ready Shotmap export with camera labels, legend, and notes.",
    filename: "shotmap-sample-export.pdf",
    publicPath: "/downloads/sample-export.pdf",
    contentType: "application/pdf",
    category: "sample",
    available: true,
    sizeLabel: "PDF"
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description: "The current Shotmap Studio terms document.",
    filename: "shotmap-studio-terms-of-service.pdf",
    publicPath: "/legal/shotmap-studio-terms-of-service.pdf",
    contentType: "application/pdf",
    category: "legal",
    available: true,
    sizeLabel: "PDF"
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    description: "The current Shotmap Studio privacy document.",
    filename: "shotmap-studio-privacy-policy.pdf",
    publicPath: "/legal/shotmap-studio-privacy-policy.pdf",
    contentType: "application/pdf",
    category: "legal",
    available: true,
    sizeLabel: "PDF"
  },
  {
    slug: "refund",
    title: "Refund Policy",
    description: "The current Shotmap Studio refund policy document.",
    filename: "shotmap-studio-refund-policy.pdf",
    publicPath: "/legal/shotmap-studio-refund-policy.pdf",
    contentType: "application/pdf",
    category: "legal",
    available: true,
    sizeLabel: "PDF"
  },
  {
    slug: "eula",
    title: "End User License Agreement",
    description: "The current Shotmap Studio EULA document.",
    filename: "shotmap-studio-desktop-eula.pdf",
    publicPath: "/legal/shotmap-studio-desktop-eula.pdf",
    contentType: "application/pdf",
    category: "legal",
    available: true,
    sizeLabel: "PDF"
  }
];

export function getDownload(slug: string) {
  return downloads.find((download) => download.slug === slug);
}

export function getDownloadsByCategory(category: DownloadCategory) {
  return downloads.filter((download) => download.category === category);
}
