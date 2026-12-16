'use client';
import { createContext, useContext, useRef, useState, useEffect, useId } from 'react';
import data from '@/data/products.json';
import { normalizePhone, validateRequest } from '@/lib/request';
import styles from './RequestDialog.module.css';
const RequestContext = createContext(null);
export function useRequest() {
  return useContext(RequestContext);
}
const initialValues = { name: '', phone: '380', comment: '', service: '', quantity: '', consent: false };
export default function RequestProvider({ children }) {
  const dialog = useRef(null);
  const previousFocus = useRef(null);
  const [configuration, setConfiguration] = useState(null);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(false);
  const titleId = useId();
  function openRequest(nextConfiguration = null) {
    previousFocus.current = document.activeElement;
    setConfiguration(nextConfiguration);
    setValues({...initialValues,service:nextConfiguration?.service || ''});
    dialog.current.scrollTop=0;
    setPreview(false);
    setErrors({});
    dialog.current.showModal();
    document.body.style.overflow = 'hidden';
  }
  function close() {
    dialog.current.close();
  }
  useEffect(() => {
    const element = dialog.current;
    function onClose() {
      document.body.style.overflow = document.querySelector('dialog[open]') ? 'hidden' : '';
      previousFocus.current?.focus();
    }
    element.addEventListener('close', onClose);
    return () => {
      element.removeEventListener('close', onClose);
      document.body.style.overflow = '';
    };
  }, []);
  function update(event) {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : name === 'phone' ? normalizePhone(value) : value,
    }));
  }
  function saveRequest(){
    const lines = ['RESONIK · Запит на виготовлення',product?.name || values.service || 'Потрібна консультація',details,
      values.quantity && 'Кількість: '+values.quantity+' шт.',values.comment,values.name,'+'+values.phone];
    const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.filter(Boolean).join('\n')],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;
    a.download='RESONIK-request.txt';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  useEffect(()=>{ if(dialog.current?.open) dialog.current.scrollTop=0 },[preview]);
  function submit(event) {
    event.preventDefault();
    const nextErrors = validateRequest(values);
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) setPreview(true);
  }
  const product = data.products.find((item) => item.id === configuration?.productId);
  const details = configuration
    ? [
        data.vehicleOptions.find((item) => item.id === configuration.vehicle)?.name,
        configuration.generation,
        data.materials.find((item) => item.id === configuration.material)?.name,
        data.colors.find((item) => item.id === configuration.color)?.name,
      ]
        .filter(Boolean)
        .join(' · ')
    : '';
  return (
    <RequestContext.Provider value={{ openRequest }}>
      {children}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className={styles.content}>
          <button type="button" className={styles.close} aria-label="Закрити форму" onClick={close}>
            ×
          </button>
          <p className="eyebrow">RESONIK　/　{preview ? "02" : "01"}　З 02</p>
          <h2 id={titleId}>
            Запит на виготовлення
          </h2>
          {product && (
            <div className={styles.summary}>
              <strong>{product.name}</strong>
              <p>{details}</p>
            </div>
          )}
          <p className={styles.local}>
            Запит можна завантажити як TXT. Форма не надсилає дані до майстерні.
          </p>
          {preview ? (
            <div role="status" className={styles.preview}>
              <h3>Перевірте деталі</h3>
              
              <dl>
                {!product && <><dt>Напрям</dt><dd>{values.service || 'Потрібна консультація'}</dd></>}
                {values.quantity && <><dt>Кількість</dt><dd>{values.quantity} шт.</dd></>}
                <dt>Ім’я</dt>
                <dd>{values.name}</dd>
                <dt>Телефон</dt>
                <dd>+{values.phone}</dd>
                {values.comment && (
                  <>
                    <dt>Ваш задум</dt>
                    <dd>{values.comment}</dd>
                  </>
                )}
              </dl>
              <button type="button" className={styles.submit} onClick={saveRequest}>Завантажити TXT ↓</button>
              <button type="button" onClick={() => setPreview(false)}>
                Повернутися до форми
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              {!product && <label>Напрям
                <select name="service" value={values.service} onChange={update}>
                  <option value="">Потрібна консультація</option>
                  <option>Токарна обробка</option><option>Зварювання</option>
                </select>
              </label>}
              <label>Кількість, шт.
                <input inputMode="numeric" name="quantity" placeholder="Уточню пізніше" value={values.quantity}
                  onChange={e=>setValues(v=>({...v,quantity:e.target.value.replace(/\D/g,'').replace(/^0+/,'').slice(0,7)}))}/>
              </label>
              <label>
                Ваше ім’я
                <input
                  name="name"
                  value={values.name}
                  onChange={update}
                  maxLength={80}
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${titleId}-name` : undefined}
                />
              </label>
              {errors.name && (
                <p className={styles.error} id={`${titleId}-name`}>
                  {errors.name}
                </p>
              )}
              <label>
                Телефон
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={`+${values.phone}`}
                  onChange={update}
                  maxLength={16}
                  required
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={`${titleId}-phone`}
                />
              </label>
              <p id={`${titleId}-phone`} className={errors.phone ? styles.error : styles.hint}>
                {errors.phone || 'До 12 цифр. Наприклад, +380501234567.'}
              </p>
              <label>
                Що потрібно виготовити?
                <textarea
                  name="comment"
                  value={values.comment}
                  onChange={update}
                  maxLength={1500}
                  rows={3}
                  placeholder={product ? "Авто, рік, комплектація…" : values.service==="Зварювання" ? "Габарити рами, профіль, навантаження…" : "Деталь, діаметри, довжина, матеріал…"}
                />
              </label>
              <label className={styles.consent}>
                <input name="consent" type="checkbox" checked={values.consent} onChange={update} />
                <span>Погоджуюся на обробку даних у браузері для створення запиту.</span>
              </label>
              {errors.consent && <p className={styles.error}>{errors.consent}</p>}
              <button type="submit" className={styles.submit}>
                Переглянути запит <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </dialog>
    </RequestContext.Provider>
  );
}
