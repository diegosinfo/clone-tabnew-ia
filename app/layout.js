import "./globals.css";

export const metadata = {
  title: "Lista de Nomes",
  description: "Lista de nomes Diego, Rose e Theodoro",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
