import Link from 'next/link';
import Brand from '../Brand/Brand';
import Button from '../Button/Button';
import styles from './Footer.module.css';
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <h2>
            Є креслення<br />або зразок?
          </h2>
          <div>
            <p>
              Вкажіть матеріал, кількість і розміри, які важливо витримати. Якщо чогось бракує, уточнимо разом.
            </p>
            <Button light>Підготувати запит</Button>
          </div>
        </div>
        <div className={styles.bottom}>
          <Brand footer />
          <nav aria-label="Навігація у футері">
            <Link href="/catalog">Каталог</Link>
            <Link href="/production">Виробництво</Link>
            <Link href="/how-to-order">Як замовити</Link>
          </nav>
        </div>
        <p className={styles.signature}>RESONIK · Металообробка на замовлення</p>
      </div>
    </footer>
  );
}
