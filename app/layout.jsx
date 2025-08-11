import './globals.css';

export const metadata = {
  title: 'David Hortas',
  description: 'Sitio personal de David Hortas',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-[#0a0b0e] text-white">
        {children}
      </body>
    </html>
  );
}