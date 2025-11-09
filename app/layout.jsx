import "./globals.css";
export const metadata = {
  title: "Random Joke Cloud",
  description: "Tiny full-stack Next.js app with a serverless API on Vercel."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-violet-50 text-slate-800">
        <link rel="icon" href="/favicon.png" sizes="32x32" />
        <link rel="manifest" href="/manifest.json" />
        <div className="mx-auto max-w-3xl p-6">{children}</div>
      </body>
    </html>
  );
}
