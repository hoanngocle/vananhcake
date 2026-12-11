'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { validateContact, type ContactValues } from '@/lib/contact-validation';

const fields = [
  { name: 'name', label: 'Tên của bạn', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email của bạn', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'SĐT của bạn', type: 'tel', autoComplete: 'tel' },
  { name: 'subject', label: 'Chủ đề', type: 'text', autoComplete: 'off' },
] as const;
export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [notice, setNotice] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget)) as ContactValues;
    const nextErrors = validateContact(values);
    setErrors(nextErrors); setNotice('');
    const first = Object.keys(nextErrors)[0];
    if (first) { formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setNotice('Tin nhắn chưa được gửi. Vui lòng liên hệ qua số điện thoại bên trên để được hỗ trợ.');
  }
  return <form ref={formRef} id="contact-form" className="bg-white p-5 contact-form" onSubmit={submit} method="post" noValidate aria-label="Gửi góp ý">
    <noscript><p className="form-notice">Vui lòng bật JavaScript để sử dụng biểu mẫu, hoặc gọi số điện thoại bên trên để được hỗ trợ.</p></noscript>
    <fieldset disabled={!ready} className="contact-fields">
    {fields.map(field => <div className="form-group" key={field.name}>
      <label className="sr-only" htmlFor={`contact-${field.name}`}>{field.label}</label>
      <input id={`contact-${field.name}`} className="form-control" name={field.name} type={field.type} placeholder={field.label} autoComplete={field.autoComplete} required aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `error-${field.name}` : undefined} />
      {errors[field.name] && <p className="field-error" id={`error-${field.name}`}>{errors[field.name]}</p>}
    </div>)}
    <div className="form-group"><label className="sr-only" htmlFor="contact-message">Nội dung góp ý</label>
      <textarea id="contact-message" cols={30} rows={7} name="message" className="form-control" placeholder="Nội dung góp ý" required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'error-message' : undefined} />
      {errors.message && <p className="field-error" id="error-message">{errors.message}</p>}
    </div>
    <div className="form-group"><button type="submit" className="btn btn-primary py-3 px-5 contact-submit" style={{ backgroundColor: '#fff', borderColor: '#f8c53f' }}>Gửi góp ý</button></div>
    </fieldset>
    <div role="status" aria-live="polite">{notice && <p className="form-notice">{notice}</p>}</div>
  </form>;
}
