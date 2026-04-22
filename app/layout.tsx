import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Poppins } from "next/font/google";
import Welcome from "@/components/Welcome";
import BgMusic from "@/components/BgMusic";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "CinemaElnura",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>

      <body className={poppins.className}>
        <BgMusic />
  <Welcome />   
  <Navbar />
  {children}
  <Footer />
</body>
    </html>
  );
}