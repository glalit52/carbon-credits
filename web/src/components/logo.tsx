import Image from "next/image";
import Link from "next/link";

import mark from "@/app/apple-icon.png";
import { PARENT_BRAND } from "@/lib/brand";
import { APP_NAME } from "@/lib/env";

export function BrandLockup() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src={mark} width={34} height={34} alt="" unoptimized className="shrink-0" />
      <span className="grid leading-none">
        <span className="font-bold tracking-tight">{APP_NAME}</span>
        <span className="mt-1 text-[10px] font-medium whitespace-nowrap opacity-80">by {PARENT_BRAND}</span>
      </span>
    </span>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex" aria-label={`${APP_NAME} by ${PARENT_BRAND}`}>
      <BrandLockup />
    </Link>
  );
}
