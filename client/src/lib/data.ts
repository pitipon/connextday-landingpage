import type { Package, Addon, PortfolioItem } from "@shared/schema";

export const packages: Package[] = [
  {
    id: "basic",
    name: "แพ็กเกจเบสิค",
    nameEn: "Basic Package",
    price: 3900,
    posts: "2 โพสต์",
    postsEn: "2 Posts per week",
    subtitle: false,
    graphics: "เพิ่มได้",
    graphicsEn: "Optional",
    consultation: true,
    promotion: "จ่าย 6 เดือน แถม 1 เดือน",
    promotionEn: "Pay 6 months, get 1 free",
    featured: false,
  },
  {
    id: "pro",
    name: "แพ็กเกจโปร",
    nameEn: "Pro Package",
    price: 6900,
    posts: "2 คลิป + 2 โพสต์",
    postsEn: "2 Videos + 2 Posts per week",
    subtitle: true,
    graphics: "รวมแล้ว",
    graphicsEn: "Included",
    consultation: true,
    promotion: "จ่าย 6 เดือน แถม 1 เดือน",
    promotionEn: "Pay 6 months, get 1 free",
    featured: true,
  },
];

export const addons: Addon[] = [
  {
    id: "subtitle",
    name: "Subtitle หรือพากย์เสียงจีน",
    nameEn: "Chinese Subtitle or Voiceover",
    price: 600,
    description: "เพิ่มคำบรรยายหรือพากย์เสียงภาษาจีนในวิดีโอของคุณ",
    descriptionEn: "Add Chinese subtitles or voiceover to your videos",
    unit: "ต่อคลิป",
    unitEn: "per video",
  },
  {
    id: "graphics",
    name: "Graphic จีน",
    nameEn: "Chinese Graphics",
    price: 300,
    description: "ออกแบบกราฟิกสไตล์จีนสำหรับโพสต์ของคุณ",
    descriptionEn: "Design Chinese-style graphics for your posts",
    unit: "ต่อโพสต์",
    unitEn: "per post",
  },
  {
    id: "translation",
    name: "แปล Caption",
    nameEn: "Caption Translation",
    price: 150,
    description: "แปล caption จากภาษาไทย/อังกฤษเป็นภาษาจีน",
    descriptionEn: "Translate captions from Thai/English to Chinese",
    unit: "ต่อโพสต์",
    unitEn: "per post",
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    metric: "+3,200",
    metricEn: "+3,200 Views",
    description: "ภายใน 3 วัน",
    descriptionEn: "within 3 days",
  },
  {
    id: "2",
    metric: "0 → 500",
    metricEn: "0 → 500 Followers",
    description: "ผู้ติดตามใน 1 เดือน",
    descriptionEn: "followers in 1 month",
  },
  {
    id: "3",
    metric: "+5,800",
    metricEn: "+5,800 Views",
    description: "ภายใน 1 สัปดาห์",
    descriptionEn: "within 1 week",
  },
  {
    id: "4",
    metric: "850%",
    metricEn: "850% Engagement",
    description: "เพิ่ม Engagement Rate",
    descriptionEn: "Engagement Rate increase",
  },
];

export const painPoints = [
  {
    id: "1",
    title: "โพสต์ไม่เห็นในระบบจีน",
    titleEn: "Posts blocked in China",
    description: "เพราะติดแบนหรือไม่ผ่านการตรวจสอบของระบบจีน",
    descriptionEn: "Due to bans or failing Chinese system verification",
  },
  {
    id: "2",
    title: "ไม่มีทีมจีนช่วยดู",
    titleEn: "No Chinese team support",
    description: "Caption และ Hashtags ต้องเข้าใจวัฒนธรรมจีนจริงๆ",
    descriptionEn: "Captions and hashtags need real Chinese cultural understanding",
  },
  {
    id: "3",
    title: "ไม่เข้าใจ Algorithm",
    titleEn: "Don't understand the algorithm",
    description: "Xiaohongshu มี algorithm ที่แตกต่างจาก platform อื่น",
    descriptionEn: "Xiaohongshu has a unique algorithm different from other platforms",
  },
  {
    id: "4",
    title: "ไม่มีคนดูแลบัญชี",
    titleEn: "No account management",
    description: "หรือแปล caption เป็นภาษาจีนได้ถูกวัฒนธรรม",
    descriptionEn: "Or translate captions properly with cultural accuracy",
  },
];

export const whyUs = [
  {
    id: "1",
    title: "ทีมงานจีนจริง",
    titleEn: "Real Chinese Team",
    description: "ช่วยดูแล caption และโพสต์อย่างเข้าใจวัฒนธรรม",
    descriptionEn: "Managing captions and posts with cultural understanding",
  },
  {
    id: "2",
    title: "เข้าใจเทรนด์",
    titleEn: "Understand Trends",
    description: "เข้าใจวัฒนธรรมและเทรนด์ของผู้ใช้ Xiaohongshu",
    descriptionEn: "Understanding culture and trends of Xiaohongshu users",
  },
  {
    id: "3",
    title: "บริการครบ",
    titleEn: "Complete Service",
    description: "บริการครบตั้งแต่โพสต์ถึงทำ subtitle",
    descriptionEn: "Full service from posting to subtitle creation",
  },
  {
    id: "4",
    title: "ราคาชัดเจน",
    titleEn: "Transparent Pricing",
    description: "โปร่งใส ไม่ต้องผ่านเอเจนซี่จีนใหญ่",
    descriptionEn: "Transparent, no need for large Chinese agencies",
  },
];
