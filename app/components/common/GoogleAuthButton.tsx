'use client';

import { FcGoogle } from 'react-icons/fc';
import { toast } from 'sonner';
import Button from '@/app/components/ui/Button';

export interface GoogleAuthButtonProps {
  label?: string;
  dividerText?: string;
  onClick?: () => void;
}

export default function GoogleAuthButton({
  label = 'Google',
  dividerText = 'Or register with',
  onClick,
}: GoogleAuthButtonProps) {
  const handleGoogleAuth = () => {
    if (onClick) {
      onClick();
      return;
    }

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URI;
    if (!apiBaseUrl) {
      toast.error('API URL is not configured.');
      return;
    }

    window.location.href = `${apiBaseUrl.replace(/\/$/, '')}/auth/google`;
  };

  return (
    <>
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-gray-600" />
        <span className="text-sm text-gray-300">{dividerText}</span>
        <div className="flex-1 h-px bg-gray-600" />
      </div>

      <Button
        className="bg-[#ededed] transition py-4 rounded-xl flex items-center justify-center gap-3"
        type="button"
        onclick={handleGoogleAuth}
      >
        <FcGoogle size={20} />
        <span className="font-medium text-black">{label}</span>
      </Button>
    </>
  );
}
