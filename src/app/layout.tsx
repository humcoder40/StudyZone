import type { Metadata } from "next";
import { headers } from "next/headers";
import { Fraunces, Noto_Nastaliq_Urdu, Sora } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { auth } from "@/lib/auth";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "StudyZone · Class 10 English",
  description:
    "StudyZone helps Class 10 students learn PTB English — chapter scenes, diagrams, Skill score practice, and AI-checked short answers.",
};

/** SSR the signed-in user so the top bar never flashes "Log in" on reload. */
async function getInitialUser() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    return session?.user
      ? { name: session.user.name, email: session.user.email }
      : null;
  } catch {
    return null;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialUser = await getInitialUser();

  return (
    <html
      lang="en"
      className={`${sora.variable} ${fraunces.variable} ${nastaliq.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col text-ink">
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          <AppShell initialUser={initialUser}>{children}</AppShell>
        </div>
      </body>
    </html>
  );
}
