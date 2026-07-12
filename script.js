const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-nav]');

if (menuToggle && navigation) {
  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (restoreFocus) menuToggle.focus();
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMenu();
    } else {
      menuToggle.setAttribute('aria-expanded', 'true');
      navigation.classList.add('is-open');
      document.body.classList.add('menu-open');
    }
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    const isEscape = event.key === 'Escape' || event.key === 'Esc' || event.code === 'Escape';
    if (isEscape && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu({ restoreFocus: true });
    }
  });
}

const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    const selectedCategory = filter.dataset.filter;

    filters.forEach((item) => {
      const selected = item === filter;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    projects.forEach((project) => {
      project.hidden = selectedCategory !== 'all' && project.dataset.category !== selectedCategory;
    });
  });
});

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

const enquiryForms = document.querySelectorAll('[data-en-form]');

enquiryForms.forEach((form) => {
  const fields = [...form.querySelectorAll('input:not([type="checkbox"]), select, textarea')];
  const consent = form.querySelector('input[type="checkbox"][required]');
  const consentWrapper = form.querySelector('[data-en-check-field]');
  const status = form.querySelector('[data-form-status]');

  const updateField = (field) => {
    const wrapper = field.closest('[data-en-field]');
    if (!wrapper) return field.checkValidity();
    const valid = field.checkValidity();
    wrapper.classList.toggle('is-invalid', !valid);
    field.setAttribute('aria-invalid', String(!valid));
    return valid;
  };

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') updateField(field);
    });
    field.addEventListener('change', () => updateField(field));
  });

  consent?.addEventListener('change', () => {
    consent.setAttribute('aria-invalid', String(!consent.checked));
    consentWrapper?.classList.toggle('is-invalid', !consent.checked);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status?.classList.remove('is-visible');
    const invalidFields = fields.filter((field) => !updateField(field));

    if (consent) {
      const consentValid = consent.checked;
      consent.setAttribute('aria-invalid', String(!consentValid));
      consentWrapper?.classList.toggle('is-invalid', !consentValid);
      if (!consentValid) invalidFields.push(consent);
    }

    if (invalidFields.length) {
      invalidFields[0].focus();
      return;
    }

    status?.classList.add('is-visible');
  });
});
