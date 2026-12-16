import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata = { title: '404 — Сторінку не знайдено' };

export default function NotFound() {
  return (
    <section className={styles.page}>
      <svg className={styles.code} viewBox="0 0 641 244" role="img" aria-label="404">
        <path fillRule="evenodd" d="M0 160L111 0H182V150H205V201H182V244H122V201H0Z M62 150H122V61Z M249 0H392L422 30V214L392 244H249L219 214V30Z M291 51L279 63V181L291 193H350L362 181V63L350 51Z M436 160L547 0H618V150H641V201H618V244H558V201H436Z M498 150H558V61Z" />
      </svg>
      <h1>Тут пусто</h1>
      <p>Спробуйте знайти те, що вам потрібно, у нашому каталозі.</p>
      <Link className={styles.catalog} href="/catalog">До каталогу</Link>
      <Link className={styles.home} href="/">На головну</Link>
    </section>
  );
}
