import Link from "next/link";
import type { ComponentProps } from "react";

type DownloadThenTrialLinkProps = Omit<ComponentProps<typeof Link>, "href">;

/** Open trial instructions before the user explicitly starts the Mac download. */
export function DownloadThenTrialLink({ children, ...props }: DownloadThenTrialLinkProps) {
  return (
    <Link prefetch={true} href="/trial" {...props}>
      {children}
    </Link>
  );
}
