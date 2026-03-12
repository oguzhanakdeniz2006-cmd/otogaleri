import { LanguageProvider } from "@/lib/language";

export default function TrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
