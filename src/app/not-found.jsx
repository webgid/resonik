import Image from 'next/image';
import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata = { title: '404 — Сторінку не знайдено' };

export default function NotFound() {
  return (
    <section className={styles.page}>
      <div className={styles.art} aria-hidden="true">
        <svg className={styles.code} viewBox="0 0 641 244">
          <path fillRule="evenodd" d="M0 160L111 0H182V150H205V201H182V244H122V201H0Z M62 150H122V61Z M249 0H392L422 30V214L392 244H249L219 214V30Z M291 51L279 63V181L291 193H350L362 181V63L350 51Z M436 160L547 0H618V150H641V201H618V244H558V201H436Z M498 150H558V61Z" />
        </svg>
        <svg className={styles.scale} viewBox="0 0 1296 14" stroke="currentColor">
          {[0, 1].map((side) => (
            <g key={side} transform={side ? 'translate(1296 0) scale(-1 1)' : undefined}>
              <path d="M0 7H14M7 0V14" />
              {Array.from({ length: 13 }, (_, i) => (
                <path key={i} d={`M${21 + i * 14} ${i % 5 === 4 ? '1v12' : '5v4'}`} />
              ))}
            </g>
          ))}
        </svg>
        <Image
          className={styles.bumper}
          src="/images/products/front-bumper.png"
          alt=""
          width={1222}
          height={551}
          sizes="(max-width: 700px) 106vw, (max-width: 1330px) 74vw, 960px"
          loading="eager"
        />
      </div>
      <h1>Сторінку не знайдено</h1>
      <Link className={styles.catalog} href="/catalog">До каталогу бамперів</Link>
      <Link className={styles.home} href="/">На головну</Link>
    </section>
  );
}
