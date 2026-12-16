'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Button from '@/components/Button/Button';
import s from './precision.module.css';

const points = [
  ['Посадка', 'Внутрішній діаметр визначає, як деталь сяде на вал.', '69%', '50%'],
  ['Кріплення', 'Відстань між центрами отворів має збігатися з відповідною деталлю.', '82%', '59%'],
  ['Поверхня', 'Для площин, що контактують, узгоджуємо потрібну шорсткість.', '54%', '22%'],
];

export function Hero() {
  const [active, set] = useState(0);
  return (
    <section className={s.hero}>
      <div className={s.stage}>
        <div className={s.copy}>
          <div className={s.tag}>Металообробка на замовлення</div>
          <h1>Точність<br />у металі<span>.</span></h1>
          <p>Точимо деталі та зварюємо конструкції за вашим кресленням або зразком.</p>
          <Button light>Обговорити деталь</Button>
        </div>
        <div className={s.visual}>
          <Image src="/images/flange.webp" alt="Візуалізація сталевого фланця" fill priority sizes="(max-width: 760px) 143vw, 100vw" />
          {points.map(([name,,left,top],i)=><button key={name} type="button" className={s.pin} style={{left,top}} aria-label={name} aria-controls="feature" aria-pressed={active===i} onClick={()=>set(i)}>+</button>)}
        </div>
        <div className={s.readout}>
          <div className={s.tabs}>{points.map(([name],i)=><button key={name} aria-pressed={active===i} onClick={()=>set(i)}>{name}</button>)}</div>
          <div id="feature" aria-live="polite">{points[active][1]}</div>
          <span>Фланець　/　Візуалізація</span>
        </div>
      </div>
    </section>
  );
}

const checks=[
 ['Розміри й допуски','Які розміри впливають на роботу вузла? Позначаємо їх на кресленні й погоджуємо допустимі відхилення.'],
 ['Сумісність деталей','Для втулки важливий розмір вала. Для фланця — ще й розташування отворів. Уточнюємо, з чим має з’єднатися виріб.'],
 ['Перевірка перед видачею','Звіряємо узгоджені розміри з кресленням. Якщо потрібна пробна збірка, домовляємося про неї до початку роботи.']
];
export function Quality(){
  return <section className={s.quality}>
    <div className={s.photo}><Image src="/images/probe.webp" alt="Візуалізація вимірювання поверхні" fill sizes="(max-width:760px) 100vw, 50vw"/><small>Візуалізація вимірювання</small></div>
    <div><div className={s.tag}>Контроль якості</div><h2>Що перевіряємо<br/>і навіщо</h2>
    {checks.map(([label,body],i)=><details key={label} name="quality" open={i===0}><summary>{label}</summary><p>{body}</p></details>)}</div>
  </section>
}
const services=[
 ['Токарна обробка','Втулки, вали, фланці. Для оцінки потрібні діаметри, довжина, матеріал і кількість.'],
 ['Зварювання','Рами, кронштейни та складені вузли. Узгоджуємо геометрію, місця швів і кріплень.'],
 ['Готові конструкції','У каталозі — передні й задні бампери. Оберіть основу, а кріплення погодимо під ваше авто.']
];
export function Services({full=false}){
 const Title=full?'h1':'h2';
 return <section className={s.services}><div className={s.tag}>Виробництво</div><Title>Робота з металом</Title>
 {services.map(([label,body],i)=><Link key={label} href={i===2?'/catalog':full?'/how-to-order':'/production#process-'+i} id={'process-'+i}>
 <small>0{i+1}</small><strong>{label}</strong><span>{body}</span><b aria-hidden="true">→</b></Link>)}
 </section>
}
