import type { ReactNode } from 'react';
import BrandLogo from './BrandLogo';

export interface AuthLayoutProps {
  title: ReactNode;
  tagline?: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  reversed?: boolean;
  splitBreakpoint?: 'md' | 'lg';
  panelWidthClass?: string;
  contentMaxWidthClass?: string;
  contentClassName?: string;
  mobileLogoClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export default function AuthLayout({
  title,
  tagline,
  subtitle,
  children,
  reversed = false,
  splitBreakpoint = 'lg',
  panelWidthClass,
  contentMaxWidthClass = 'max-w-sm',
  contentClassName = '',
  mobileLogoClassName = 'text-5xl font-black leading-none',
  titleClassName = 'mt-5 lg:mt-12 text-2xl lg:text-5xl font-serif',
  subtitleClassName = 'mt-3 text-sm text-gray-400',
}: AuthLayoutProps) {
  const showDesktopBrand = splitBreakpoint === 'md' ? 'hidden md:flex' : 'hidden lg:flex';
  const hideMobileBrand = splitBreakpoint === 'md' ? 'lg:hidden' : 'lg:hidden';
  const resolvedPanelWidth =
    panelWidthClass ?? (splitBreakpoint === 'md' ? 'md:w-1/2' : 'lg:w-[42%]');

  const brandPanel = (
    <div
      className={`${showDesktopBrand} flex-1 bg-[#f5f5f5] items-center justify-center`}
    >
      <BrandLogo
        href="/"
        className="block text-[120px] font-black leading-none"
      />
    </div>
  );

  const formPanel = (
    <div
      className={`w-full ${resolvedPanelWidth} bg-black text-white flex items-center justify-center px-8`}
    >
      <div className={`w-full ${contentMaxWidthClass} ${contentClassName}`}>
        <div className="text-center">
          <BrandLogo
            href="/"
            className={`block ${hideMobileBrand} ${mobileLogoClassName}`}
          />
          {tagline && (
            <p className="hidden lg:flex lg:text-2xl font-serif leading-relaxed mt-2">
              {tagline}
            </p>
          )}
          <h2 className={titleClassName}>{title}</h2>
          {subtitle && <p className={subtitleClassName}>{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );

  return (
    <section className="min-h-screen flex">
      {reversed ? (
        <>
          {formPanel}
          {brandPanel}
        </>
      ) : (
        <>
          {brandPanel}
          {formPanel}
        </>
      )}
    </section>
  );
}
