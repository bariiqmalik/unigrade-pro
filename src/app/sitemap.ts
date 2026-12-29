import { MetadataRoute } from "next";

const BASE_URL = "https://unigrade-pro.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/calculator/gpa",
    "/calculator/cgpa",
    "/calculator/attendance",
    "/calculator/exam",
    "/calculator/predictor",
    "/dashboard",
    "/planner",
    "/how-we-calculate",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/calculator") ? 0.9 : 0.6,
  }));
}
