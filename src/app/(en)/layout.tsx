import { RootShell } from "@/components/RootShell";
import { rootMetadata, viewport } from "../metadata";

export const metadata = rootMetadata("en");
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
