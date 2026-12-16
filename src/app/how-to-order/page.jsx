import s from '../precision.module.css';
import Button from '@/components/Button/Button';
export const metadata={title:'Як замовити металообробку'};
export default function Order(){
  return <section className={s.order}><div className={s.tag}>Як замовити</div>
    <h1>Від ескізу до деталі</h1>
    {[
      ['Підготуйте креслення або зразок','Підійде й ескіз від руки. Вкажіть габарити в міліметрах, позначте місця кріплення та поверхні, що мають точно прилягати.'],
      ['Опишіть умови роботи','Вкажіть кількість, бажаний матеріал і строк. Якщо марка металу невідома, опишіть навантаження й умови експлуатації.'],
      ['Погодьте виготовлення','Перед початком роботи уточнимо конструкцію, контрольні розміри, вартість і дату готовності.']
    ].map(([name,text],i)=><article key={name}><small>0{i+1}</small><div><h2>{name}</h2><p>{text}</p></div></article>)}
    <Button>Підготувати запит</Button>
  </section>
}
