export const base = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://deepsaha.vercel.app",
).origin;
export const linkedin = "https://www.linkedin.com/in/sommayadeep-saha/";
export const email = "mailto:sommayadeepsaha@gmail.com";
export function seo(
  path: string,
  title: string,
  description: string,
  image = "/portrait.webp",
) {
  const images = [new URL(image, base).href];
  return {
    title,
    description,
    alternates: { canonical: base + path },
    openGraph: { title, description, url: base + path, images },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images,
    },
  };
}
