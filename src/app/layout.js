 
import "../styles/globals.css";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

export const metadata = {
  title: "Hire Dedicated Developers | Logopium",
  description: "Top rated dedicated software developers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
