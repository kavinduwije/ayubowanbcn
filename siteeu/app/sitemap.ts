export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteConfig, type Locale } from "@/lib/site-config";
import { canonicalUrl, languageAlternates, pageDetails, publicPaths } from "@/lib/seo";
import { tipHours, travelTipsPath, travelTipsReviewedAt } from "@/lib/travel-tips";
import { travelGuides, guidesReviewedAt } from "@/lib/travel-guides";
export default function sitemap():MetadataRoute.Sitemap {
  return publicPaths.flatMap((path)=>(["en","es"] as Locale[]).map((locale)=>{
    const guide=travelGuides.find(item=>path===`/${item.slug}`);
    const {image,experience}=pageDetails(path,locale);
    const tips=path===travelTipsPath;
    const images=[image,...(experience?.gallery??[]).map(photo=>photo.src),...(tips?tipHours.flatMap(hour=>hour.image?[hour.image.src]:[]):[])].filter((src,i,all)=>all.indexOf(src)===i).map(src=>`${siteConfig.url}${src}`);
    return {url:canonicalUrl(path,locale),...(guide?{lastModified:guide.reviewedAt ?? guidesReviewedAt}:tips?{lastModified:travelTipsReviewedAt}:{}),alternates:{languages:languageAlternates(path)},images};
  }));
}
