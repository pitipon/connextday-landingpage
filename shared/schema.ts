import { z } from "zod";

export const packageSchema = z.object({
  id: z.string(),
  name: z.string(),
  nameEn: z.string(),
  price: z.number(),
  posts: z.string(),
  postsEn: z.string(),
  subtitle: z.boolean(),
  graphics: z.string(),
  graphicsEn: z.string(),
  consultation: z.boolean(),
  promotion: z.string(),
  promotionEn: z.string(),
  featured: z.boolean().default(false),
});

export const addonSchema = z.object({
  id: z.string(),
  name: z.string(),
  nameEn: z.string(),
  price: z.number(),
  description: z.string(),
  descriptionEn: z.string(),
  unit: z.string(),
  unitEn: z.string(),
});

export const portfolioItemSchema = z.object({
  id: z.string(),
  metric: z.string(),
  metricEn: z.string(),
  description: z.string(),
  descriptionEn: z.string(),
});

export type Package = z.infer<typeof packageSchema>;
export type Addon = z.infer<typeof addonSchema>;
export type PortfolioItem = z.infer<typeof portfolioItemSchema>;
