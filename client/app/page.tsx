import { PAGES } from "@/constants";
import { redirect } from "next/navigation";

export default function Home() {
  // Redirect immediately when visiting `/`
  redirect(PAGES.dashboard);

  return null; // This will never render
}
