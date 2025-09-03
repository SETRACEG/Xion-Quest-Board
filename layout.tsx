import "./globals.css";
import Nav from "@/components/Nav";

export const metadata = {
  title: "XION Quest Board",
  description: "Community quests, XP and submissions for XION.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <Nav />
        <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
