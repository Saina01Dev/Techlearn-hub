import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./globals.css";

export default function RootLayout({
  children,
}:{
  children: React.ReactNode;
}) {
  return(
    <html lang="en">
      <body >
        <Navbar/>
        <div className="w-[90%]">
                 {children}

        </div>
       
        <Footer />
      </body>
    </html>
  );
}