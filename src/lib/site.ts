const normalize = (value?: string) => value?.replace(/\/+$/, "") || undefined;

export const siteUrl =
  normalize(process.env.NEXT_PUBLIC_SITE_URL) ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
