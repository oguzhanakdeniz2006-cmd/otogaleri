import { LanguageProvider } from "@/lib/language";

export default function EnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
