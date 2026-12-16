import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/Button/Button';
import { Quality } from '../precision';
import s from './process.module.css';

export default function Process({welding=false}) {
  const title=welding?'Зварювання':'Токарна обробка';
  const rows=welding?[
    ['Конструкція','Ескіз із габаритами, кутами й місцями кріплення.'],
    ['Матеріал','Тип металу, переріз профілю й товщина стінки.'],
    ['Умови роботи','Де стоятиме виріб і яке навантаження він сприйматиме.']
  ]:[
    ['Геометрія','Довжина, зовнішній і внутрішній діаметри в міліметрах.'],
    ['Посадка','З якою деталлю має з’єднатися виріб? Чи потрібен вільний хід?'],
    ['Матеріал','Марка металу, якщо відома, або короткий опис умов роботи.']
  ];
  return <>
    <section className={s.dark}>
      <nav className={s.nav} aria-label="Напрями виробництва">
        <Link href="/production" aria-current={!welding?'page':undefined}>Токарна обробка</Link>
        <Link href="/production/welding" aria-current={welding?'page':undefined}>Зварювання</Link>
      </nav>
      <div className={s.stage}>
        <div className={s.visual}>
          <Image src={welding?'/images/weld.webp':'/images/flange.webp'} fill priority sizes="(max-width: 780px) 100vw, 60vw" alt={welding?'Зварний шов':'Сталевий фланець'}/>
          <span>Візуалізація</span>
        </div>
        <div className={s.copy}>
          <small>Виробництво　/　{welding?'02':'01'}</small>
          <h1>{title}</h1>
          <p>{welding?'Зварюємо рами, опори та кронштейни. До роботи узгоджуємо кути, розташування швів і точки кріплення.':'Точимо втулки, вали та фланці. За кресленням або зразком визначаємо, які розміри впливають на роботу вузла.'}</p>
          <Button light configuration={{service:title}}>Підготувати запит</Button>
        </div>
      </div>
    </section>
    <section className={s.brief}><div><h2>Що потрібно<br/>для оцінки</h2><Link href="/how-to-order">Як замовити →</Link></div>
      <dl>{rows.map(([key,value],i)=><div key={key}><dt><small>0{i+1}</small>{key}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    {welding?<section className={s.check}><small>Контроль якості</small><h2>Чи збігаються кріплення?</h2><p>Для рами перевіряємо діагоналі та відстані між отворами. Якщо вона має стати на готову основу, додайте до ескізу розміри цієї основи.</p><Button light configuration={{service:title}}>Описати конструкцію</Button></section>:<Quality/>}
  </>;
}
