import { RootShell } from "@/components/RootShell";
import { rootMetadata, viewport } from "../metadata";

export const metadata = rootMetadata("id");
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="id">{children}</RootShell>;
}
