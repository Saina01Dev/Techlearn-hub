import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AIAssistant from "./components/AIAssistant";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata = {
  title: 'TechLearn Hub',
  description: 'The #1 platform for modern programming',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col">
        <Toaster position="top-right" />
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <AIAssistant />
        <Footer />
      </body>
    </html>
  );
}