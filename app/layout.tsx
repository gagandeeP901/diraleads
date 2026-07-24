import { Raleway, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--raleway",
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--montserrat",
  weight: ["400", "500", "600", "700"],
});


export const metadata = {
  title: "DiraLeads",
  description: "Rental Marketplace",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${montserrat.variable}`}>
         <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}


