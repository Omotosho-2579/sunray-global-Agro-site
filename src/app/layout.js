import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Sunray Global Agro Ltd | Premium Nigerian Agro-Commodities",
  description: "Nigeria's trusted agro-commodity exporter. Sesame seeds, cashew nuts, cocoa beans and more — shipped to 50+ countries with full certifications.",
  keywords: "Nigerian agro export, sesame seeds Nigeria, cashew nuts export, Nigerian food, cocoa beans, agro commodities",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
