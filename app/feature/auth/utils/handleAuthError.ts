import { AxiosError } from 'axios';
import { toast } from 'sonner';

/**
 * Extracts a readable message from an Axios/unknown error and displays a toast.
 */
export function handleAuthError(error: unknown, fallbackMessage: string): number | undefined {
  if (error instanceof AxiosError) {
    const status = error.response?.status;
    const backendMessage = error.response?.data?.message;
    const errorMessage = Array.isArray(backendMessage)
      ? backendMessage[0]
      : backendMessage || fallbackMessage;

    if (status === 409) {
      toast.info('Email already registered. Please login.');
      return status;
    }

    toast.error(errorMessage);
    return status;
  }

  toast.error('Unable to connect to the server. Please try again.');
  return undefined;
}
