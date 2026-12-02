import "@/app/globals.css";
import { ToastContainer } from 'react-toastify';

export const metadata = {
  title: "login",
  description: "login",
};

export default function RootLayout({ children }) {
  return (
    <>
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
      // theme="light"
      // transition={Bounce}
      />
      <html lang="en" className={`h-full antialiased`}>
        <body className="min-h-full flex flex-col">
          {children}
        </body>
      </html>
    </>
  );
}
