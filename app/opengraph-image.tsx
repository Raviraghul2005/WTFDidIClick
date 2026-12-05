import { OG_SIZE, createSocialCardImage } from "@/lib/og-card";

export const alt =
  "WTFDidIClick — You clicked. We don't know why either.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return createSocialCardImage();
}
