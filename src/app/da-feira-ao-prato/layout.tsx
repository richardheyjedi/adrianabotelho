import { Playfair_Display, Red_Hat_Display } from 'next/font/google';
import '../da-feira-sales-page.css';

// Fontes da marca, carregadas só nesta página (os mesmos pesos da página do Lovable).
// As variáveis são lidas em da-feira-sales-page.css.
const playfair = Playfair_Display({
  style: 'italic',
  weight: ['500', '600'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--brand-display',
});

const redHat = Red_Hat_Display({
  style: ['normal', 'italic'],
  weight: ['400', '600', '700', '800'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--brand-sans',
});

export default function DaFeiraAoPratoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${playfair.variable} ${redHat.variable}`} style={{ display: 'contents' }}>{children}</div>;
}
