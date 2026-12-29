// Ye file sabhi pages ke liye shared navbar aur footer dikhati hai.
import "./globals.css";
import Navbar from "@/components/Navbar";
import { profile } from "@/data/profile";

export const metadata = { title: `${profile.name} | Portfolio`, description: `${profile.role} portfolio` };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
