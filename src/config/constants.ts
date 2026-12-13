import { SITE_DOMAIN } from '@/config/site';

/**
 * Environment Variables
 */
export const ENV = {
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || `https://api.${SITE_DOMAIN}/`,
} as const;
