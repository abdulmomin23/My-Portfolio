import "./globals.css";

export const metadata = {
  title: "Md Abdul Momin | Software Developer",
  description: "Software engineering portfolio of Md Abdul Momin.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
