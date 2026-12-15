import { useId, useState, type SubmitEvent } from 'react';
import { site } from '../../config/site';

/**
 * Contact form island (hydrated with client:visible).
 * Until site.contactForm.endpoint is set, submitting opens the visitor's mail app.
 * TODO (contact milestone): Turnstile widget + POST to the contact Worker.
 */

type Field = 'name' | 'email' | 'phone' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'error';

const LIMITS: Record<Field, number> = { name: 100, email: 254, phone: 30, message: 4000 };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email.';
  if (v.phone && !/^[\d\s()+.-]{7,}$/.test(v.phone)) e.phone = 'Please enter a valid phone number.';
  if (v.message.trim().length < 10) e.message = 'Please describe the problem (10+ characters).';
  return e;
}

const inputClass =
  'w-full rounded-md border border-accent bg-bg px-3 py-2 text-text placeholder:text-text-muted focus:border-brand aria-invalid:border-brand';

export default function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const endpoint = site.contactForm.endpoint as string;

  const set = (field: Field) => (e: { target: { value: string } }) =>
    setValues((prev) => ({ ...prev, [field]: e.target.value.slice(0, LIMITS[field]) }));

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (!endpoint) {
      const body = `${values.message}\n\n${values.name}\n${values.email}\n${values.phone}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Service request from ${values.name}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  const field = (name: Field, label: string, opts: { type?: string; optional?: boolean } = {}) => {
    const id = `${uid}-${name}`;
    const errId = `${id}-error`;
    const common = {
      id,
      name,
      value: values[name],
      onChange: set(name),
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? errId : undefined,
      className: inputClass,
    };
    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={id} className="font-medium">
          {label}
          {opts.optional && <span className="text-text-muted"> (optional)</span>}
        </label>
        {name === 'message' ? (
          <textarea {...common} rows={6} required />
        ) : (
          <input
            {...common}
            type={opts.type ?? 'text'}
            required={!opts.optional}
            autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'tel'}
            inputMode={name === 'email' ? 'email' : name === 'phone' ? 'tel' : undefined}
          />
        )}
        {errors[name] && (
          <p id={errId} className="text-sm text-brand-text">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      {field('name', 'Name')}
      {field('email', 'Email', { type: 'email' })}
      {field('phone', 'Phone', { type: 'tel', optional: true })}
      {field('message', 'What do you need help with?')}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-11 items-center justify-center self-start rounded-md bg-brand px-5 py-2 text-xl font-bold text-white hover:bg-brand/85 disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send request'}
      </button>
      <p aria-live="polite" className="text-sm">
        {status === 'sent' &&
          (endpoint
            ? 'Thanks, your request was sent.'
            : 'Your mail app should open with the request ready to send.')}
        {status === 'error' && `Something went wrong. Please call or email ${site.email}.`}
      </p>
    </form>
  );
}
