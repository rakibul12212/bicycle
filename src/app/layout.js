import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import CartDrawer from "@/components/CartDrawer/CartDrawer";

export const metadata = {
  title: "Santa Cruz Bicycles | Quality Mountain & Gravel Bikes",
  description: "Cloned Santa Cruz Bicycles website. Discover high-performance mountain, gravel, and electric bikes designed for riders who demand premium, lifetime-warrantied engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingTop: 'var(--header-height)' }}>
            <main style={{ flex: '1 0 auto' }}>
              {children}
            </main>
            <Footer />
          </div>
          <CartDrawer />
          <ToastContainer
            position="bottom-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
        </CartProvider>
      </body>
    </html>
  );
}
