import "../../globals.css";
import DashboardShell from "./dashboardShell";

export const metadata = {
  title: "Admin",
  description: "admin",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <DashboardShell>
          {children}
        </DashboardShell>
      </body>
    </html>
  );
}
