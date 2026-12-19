import Link from 'next/link';

export interface BrandLogoProps {
  href?: string;
  className?: string;
  accentClassName?: string;
  showAccent?: boolean;
}

export default function BrandLogo({
  href,
  className = '',
  accentClassName = 'text-[#A78344]',
  showAccent = true,
}: BrandLogoProps) {
  const wordmark = (
    <span className={className}>
      casezo
      {showAccent ? <span className={accentClassName}>.in</span> : '.in'}
    </span>
  );

  if (href) {
    return <Link href={href}>{wordmark}</Link>;
  }

  return wordmark;
}
