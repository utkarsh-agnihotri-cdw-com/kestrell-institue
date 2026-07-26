import { readBlockConfig } from '../../scripts/aem.js';

function createField(label, name, type = 'text', options = null) {
  const wrap = document.createElement('div');
  wrap.className = 'form-field';

  const lab = document.createElement('label');
  lab.setAttribute('for', name);
  lab.textContent = label;
  wrap.append(lab);

  let input;
  if (type === 'textarea') {
    input = document.createElement('textarea');
    input.rows = 5;
  } else if (type === 'select') {
    input = document.createElement('select');
    (options || []).forEach((opt) => {
      const o = document.createElement('option');
      o.value = opt;
      o.textContent = opt;
      input.append(o);
    });
  } else {
    input = document.createElement('input');
    input.type = type;
  }

  input.id = name;
  input.name = name;
  input.required = true;
  wrap.append(input);
  return wrap;
}

/**
 * loads and decorates the form block
 * @param {Element} block The form block element
 */
export default async function decorate(block) {
  const config = readBlockConfig(block);
  const action = config.action || config.submit || '';
  const topics = (config.topics || 'Partnership,Press,Careers,General')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
  const submitLabel = config.submitlabel || config['submit-label'] || 'Send Message';
  const successMsg = config.success || 'Thank you — your message has been received.';

  // Extract optional intro content (heading etc.) from non-config rows
  const intro = document.createElement('div');
  intro.className = 'form-intro';
  [...block.children].forEach((row) => {
    const key = row.children[0]?.textContent?.trim().toLowerCase();
    const configKeys = ['action', 'submit', 'topics', 'submitlabel', 'submit-label', 'success'];
    if (!configKeys.includes(key)) {
      intro.append(...row.querySelectorAll('h1, h2, h3, h4, p'));
    }
  });

  const form = document.createElement('form');
  form.className = 'contact-form';
  form.noValidate = true;
  if (action) form.action = action;
  form.method = 'POST';

  const row = document.createElement('div');
  row.className = 'form-row';
  row.append(
    createField('Name', 'name', 'text'),
    createField('Email', 'email', 'email'),
  );
  form.append(row);
  form.append(createField('Topic', 'topic', 'select', topics));
  form.append(createField('Message', 'message', 'textarea'));

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'button primary';
  submit.textContent = submitLabel;
  form.append(submit);

  const status = document.createElement('p');
  status.className = 'form-status';
  status.setAttribute('aria-live', 'polite');
  form.append(status);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.classList.remove('error', 'success');

    if (!form.checkValidity()) {
      status.textContent = 'Please fill in all required fields.';
      status.classList.add('error');
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    submit.disabled = true;

    try {
      if (action) {
        const body = new FormData();
        Object.entries(data).forEach(([k, v]) => body.append(k, v));
        const res = await fetch(action, { method: 'POST', body });
        if (!res.ok) throw new Error('Submit failed');
      }
      status.textContent = successMsg;
      status.classList.add('success');
      form.reset();
    } catch (err) {
      status.textContent = 'Something went wrong. Please try again later.';
      status.classList.add('error');
    } finally {
      submit.disabled = false;
    }
  });

  block.replaceChildren();
  if (intro.childNodes.length) block.append(intro);
  block.append(form);
}
