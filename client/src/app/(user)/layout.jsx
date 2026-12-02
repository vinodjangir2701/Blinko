import "../globals.css";
import { Suspense } from "react";
import { Raleway } from "next/font/google";
import { ToastContainer } from "react-toastify";
import Footer from "../components/users/Footer";
import ReduxProvider from "@/Redux/ReduxProvider";
import HeaderWithUser from "./HeaderWithUser";
import Spinner from "../components/users/Spinner";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata = {
  title: "Blinko-ecommerce",
  description: "home-page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${raleway.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />

        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center">
              <Spinner />
            </div>
          }
        >
          <ReduxProvider>
            <HeaderWithUser />
            {children}
            <Footer />
          </ReduxProvider>
        </Suspense>
      </body>
    </html>
  );
}