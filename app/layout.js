import "./globals.css";

export const metadata = {
  title: "ClariMed",
  description:
    "Track patients' compliance to prescriptions and doctor's appointments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#e63946" />
        <link rel="icon" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/icon-512.png" />
      </head>
      <body className="bg-brandWhite text-gray-900">
        {/* Register service worker inside a client-only wrapper */}
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}

// Import the client component
import ServiceWorkerRegister from "./sw-register";
