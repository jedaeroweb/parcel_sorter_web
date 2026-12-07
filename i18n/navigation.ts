import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// 현재 locale 이 자동으로 붙는 Link / router (예: /rankings → /en/rankings)
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
