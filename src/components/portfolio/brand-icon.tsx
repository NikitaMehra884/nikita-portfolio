import type { ComponentType } from "react";
import {
  SiGithub,
  SiLeetcode,
  SiCodeforces,
  SiCodechef,
  SiGeeksforgeeks,
  SiHackerrank,
  SiMedium,
  SiDevdotto,
  SiYoutube,
  SiX,
} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import type { SocialKey } from "@/data/profile";

const icons: Record<SocialKey, ComponentType<{ className?: string | undefined }>> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  codeforces: SiCodeforces,
  codechef: SiCodechef,
  gfg: SiGeeksforgeeks,
  hackerrank: SiHackerrank,
  medium: SiMedium,
  devto: SiDevdotto,
  youtube: SiYoutube,
  x: SiX,
};

export function BrandIcon({ name, className }: { name: SocialKey; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} />;
}
