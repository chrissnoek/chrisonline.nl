import { plans, scanSteps } from '../../config/scan';

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function fieldError(field: Field) {
  const value = field.value.trim();
  if (field.type === 'radio')
    return field.validity.valueMissing ? 'Kies waar je aan wilt werken.' : '';
  if (!value)
    return field.required
      ? field.tagName === 'SELECT'
        ? 'Maak een keuze.'
        : 'Vul dit veld in.'
      : '';
  if (field.name === 'website') {
    try {
      const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
      if (
        url.username ||
        url.password ||
        /[\s\\]/.test(value) ||
        !/^(?:[a-z0-9-]+\.)+[a-z][a-z0-9-]+$/i.test(url.hostname)
      )
        throw new Error();
    } catch {
      return 'Vul een website in, bijvoorbeeld voorbeeld.nl, of laat dit veld leeg.';
    }
  }
  if (
    field.type === 'email' &&
    (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
  )
    return 'Vul een geldig e-mailadres in.';
  if (field.type === 'tel' && value.replace(/\D/g, '').length < 6)
    return 'Vul een telefoonnummer in of laat dit veld leeg.';
  return '';
}

export function initScanRequest() {
  const form = document.querySelector<HTMLFormElement>('#scan-request');
  if (!form || form.dataset.ready) return;
  const steps = Array.from(form.querySelectorAll<HTMLElement>('[data-step]'));
  const progress = form.querySelector<HTMLElement>('.wizard')!;
  const labels = progress.querySelectorAll('li');
  const next = form.querySelector<HTMLButtonElement>('.next')!;
  const back = form.querySelector<HTMLButtonElement>('.back')!;
  const submit = form.querySelector<HTMLButtonElement>('.send')!;
  const failure = form.querySelector<HTMLElement>('.failure')!;
  const received = document.getElementById('scan-received')!;
  const review = form.querySelector('details')!;
  const fields = (element: Element) =>
    Array.from(element.querySelectorAll<Field>('input,select,textarea'));
  const last = steps.length - 1;
  let index = 0;
  let busy = false;

  function updatePlan() {
    const plan = form!.querySelector<HTMLInputElement>('[name=interesse]:checked')?.value;
    for (const group of form!.querySelectorAll<HTMLElement>('[data-for-plan]')) {
      const hide = group.dataset.forPlan === 'geo' ? plan === plans[1] : plan === plans[0];
      group.hidden = hide;
      for (const field of fields(group)) field.disabled = hide;
    }
  }

  function showReview() {
    const list = review.querySelector('dl')!;
    const data = new FormData(form!);
    list.replaceChildren();
    for (const step of scanSteps.slice(0, -1)) {
      for (const field of step.fields) {
        const value = data.get(field.name)?.toString().trim();
        if (!value) continue;
        const label = document.createElement('dt');
        const answer = document.createElement('dd');
        label.textContent = field.label;
        answer.textContent = value;
        list.append(label, answer);
      }
    }
    review.open = false;
    review.hidden = false;
  }

  function show(n: number, scroll = true) {
    index = n;
    steps.forEach((step, i) => {
      step.hidden = i !== n;
      labels[i].classList.toggle('done', i < n);
      if (i === n) labels[i].setAttribute('aria-current', 'step');
      else labels[i].removeAttribute('aria-current');
    });
    next.hidden = n === last;
    back.hidden = n === 0;
    submit.hidden = n !== last;
    failure.hidden = true;
    if (n === last) showReview();
    else
      next.querySelector('span')!.textContent = [
        'Verder naar je klanten',
        'Verder naar je doelen',
        'Naar je contactgegevens',
      ][n];
    if (scroll) {
      steps[n].querySelector<HTMLElement>('[tabindex]')!.focus({ preventScroll: true });
      progress.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  function validate(field: Field) {
    const wrapper = field.closest<HTMLElement>('[data-field]')!;
    const error = fieldError(field);
    wrapper.querySelector<HTMLElement>('.field__error')!.textContent = error;
    for (const control of fields(wrapper)) control.setAttribute('aria-invalid', String(!!error));
    return !error;
  }

  function check(n: number) {
    const invalid = fields(steps[n]).filter((f) => !f.disabled && !validate(f));
    if (!invalid.length) return true;
    if (index !== n) show(n);
    invalid[0].focus();
    return false;
  }

  form.addEventListener('input', (event) => {
    const field = event.target as Field;
    if (field.name === 'interesse') updatePlan();
    if (field.getAttribute('aria-invalid') === 'true') validate(field);
  });
  const advance = () => {
    if (!busy && index < last && check(index)) show(index + 1);
  };
  next.addEventListener('click', advance);
  back.addEventListener('click', () => {
    if (!busy && index) show(index - 1);
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    if (index !== last) {
      advance();
      return;
    }
    for (let i = 0; i < steps.length; i++) if (!check(i)) return;
    const data = new URLSearchParams();
    for (const [name, value] of new FormData(form)) {
      if (typeof value === 'string') data.set(name, value.trim());
    }
    if (data.get('bot-field')) return;
    busy = true;
    failure.hidden = true;
    submit.disabled = back.disabled = true;
    const label = submit.querySelector('span')!;
    const original = label.textContent;
    label.textContent = 'Versturen…';
    form.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error();
      form.reset();
      form.hidden = true;
      received.hidden = false;
      received.querySelector<HTMLElement>('[tabindex]')!.focus({ preventScroll: true });
      received.scrollIntoView({ block: 'nearest' });
      window.dispatchEvent(
        new CustomEvent('co:lead-submitted', { detail: { form_name: 'ai-scan' } }),
      );
    } catch {
      failure.hidden = false;
      failure.scrollIntoView({ block: 'nearest' });
    } finally {
      busy = false;
      submit.disabled = back.disabled = false;
      label.textContent = original;
      form.removeAttribute('aria-busy');
    }
  });
  form.dataset.ready = 'true';
  form.noValidate = true;
  progress.hidden = false;
  updatePlan();
  show(0, false);
}
