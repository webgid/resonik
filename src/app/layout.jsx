import localFont from 'next/font/local';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import MobileProductPicker from '@/components/MobileProductPicker/MobileProductPicker';
import RequestProvider from '@/components/RequestDialog/RequestProvider';
import './globals.css';

const manrope = localFont({
  src: '../../public/fonts/Manrope.ttf',
  variable: '--font-manrope',
  display: 'swap',
});
const mono = localFont({
  src: '../../public/fonts/IBMPlexMono-Regular.ttf',
  variable: '--font-mono',
  weight: '400',
  display: 'swap',
});
export const metadata = {
  metadataBase: new URL('https://resonik.vercel.app'),
  title: { default: 'RESONIK — металообробка на замовлення', template: '%s | RESONIK' },
  description:
    'Токарна обробка та зварювання за кресленням або зразком. Узгодження матеріалу, допусків і контрольних розмірів.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${manrope.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Перейти до вмісту
        </a>
        <RequestProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileProductPicker />
        </RequestProvider>
      </body>
    </html>
  );
}
