import type { Metadata } from 'next';
import { DaFeiraSalesPage } from '@/components/da-feira-sales-page';

export const metadata: Metadata = {
  title: 'Da feira ao prato',
  description: 'Como escolher, higienizar e guardar as hortaliças da feira para que durem a semana inteira.',
  alternates: { canonical: '/da-feira-ao-prato' },
  openGraph: {
    title: 'Da feira ao prato | Adriana Botelho',
    description: 'Como escolher, higienizar e guardar as hortaliças da feira para que durem a semana inteira.',
    type: 'website',
    url: '/da-feira-ao-prato',
    images: [{ url: '/da-feira-ao-prato/capa-da-feira-ao-prato.webp', alt: 'Capa do guia Da feira ao prato' }],
  },
  twitter: {
    title: 'Da feira ao prato | Adriana Botelho',
    description: 'Como escolher, higienizar e guardar as hortaliças da feira para que durem a semana inteira.',
    images: ['/da-feira-ao-prato/capa-da-feira-ao-prato.webp'],
  },
};

export default function DaFeiraAoPratoPage() {
  return <DaFeiraSalesPage />;
}
