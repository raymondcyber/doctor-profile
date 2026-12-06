const english = {
  institution: 'National Taiwan University Hospital',
  position: 'Department of Ophthalmology\nChief Resident',
  background: 'Education & Professional Experience',
  current: 'Current Position',
  expertise: 'Clinical Specialties',
  publications: 'Selected Publications',
  services: 'Quick Access',
  expand: 'Expand',
  collapse: 'Collapse',
  copyContact: 'Copy',
  joinLine: 'Add on LINE',
  saveContact: 'Save Contact',
  vcardHint: 'Open the downloaded .vcf file, then choose to add or import the contact.',
  shareCard: 'Share Card',
  appointment: 'Book Visit',
  clinic: 'Clinic Info',
  contact: 'Contact',
  clinicTitle: 'Clinic Information',
  department: 'Department of Ophthalmology',
  monthlySchedule: 'Monthly Schedule',
  clinicChanges: 'Check the hospital’s announcements for schedule changes.',
  clinicWalkIn: 'If appointments are full, you can ask in person about walk-in availability on the day.',
  contactIntro: 'Enter the details of your message. If you’d like a reply, please leave your contact details.',
  contactName: 'Name',
  contactMethod: 'Contact details (optional)',
  contactMessage: 'Message',
  contactPrivacy: 'Please leave out medical records, images and other sensitive personal details.',
  contactSend: 'Send',
  footerNote: 'This personal profile provides professional and general clinic information. It is separate from the hospital’s official website. Online diagnosis and emergency care are unavailable. Please do not send medical records, images or other sensitive personal information through public contact channels.',
  copy: 'Copy text',
};

// 2026–2027 Course 總表, rows 57–63. The month-local odd/even rule is in D65.
const clinicSchedule = [
  { year: 2026, month: 8, weekday: 4, period: 'pm', clinic: 9 },
  { year: 2026, month: 9, weekday: 2, period: 'pm', clinic: 9, weeks: 'odd' },
  { year: 2026, month: 10, weekday: 3, period: 'pm', clinic: 9, weeks: 'even' },
  { year: 2026, month: 11, weekday: 2, period: 'pm', clinic: 9 },
  { year: 2026, month: 12, weekday: 5, period: 'pm', clinic: 9 },
  { year: 2027, month: 1, weekday: 3, period: 'pm', clinic: 9 },
  { year: 2027, month: 2, weekday: 5, period: 'pm', clinic: 9 },
  { year: 2027, month: 3, weekday: 5, period: 'pm', clinic: 9, weeks: 'even' },
  { year: 2027, month: 4, weekday: 3, period: 'pm', clinic: 9 },
  { year: 2027, month: 5, weekday: 4, period: 'am', clinic: 11 },
  { year: 2027, month: 6, weekday: 2, period: 'pm', clinic: 9, weeks: 'even' },
  { year: 2027, month: 7, weekday: 5, period: 'pm', clinic: 9, weeks: 'even' },
];

const weekdays = [
  ['週一', 'Monday'],
  ['週二', 'Tuesday'],
  ['週三', 'Wednesday'],
  ['週四', 'Thursday'],
  ['週五', 'Friday'],
];
const englishMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const byId = (id) => document.getElementById(id);
const languageButton = byId('language');
const themeButton = byId('theme');
const dialog = byId('modal');
const shareText = byId('share-text');
const copyButton = byId('copy');
const status = byId('status');
const contactStatus = byId('contact-copy-status');
const vcardLink = byId('vcard');
const institution = byId('profile-institution');
const position = byId('profile-position');
const clinicDialog = byId('clinic-dialog');
const contactDialog = byId('contact-dialog');
const contactForm = byId('contact-form');
const contactName = byId('contact-name');
const contactMethod = byId('contact-method');
const contactMessage = byId('contact-message');
const contactSubmit = byId('contact-submit');
const contactFormStatus = byId('contact-form-status');
const deliveryUrl = contactForm.dataset.deliveryUrl.trim();
const email = byId('email-address').textContent.trim();
const lineId = byId('line-id').textContent.trim();

const translatedText = [...document.querySelectorAll('[data-i]')].map((element) => ({
  element,
  zh: element.textContent,
  en: english[element.dataset.i],
}));

let language = 'zh';
let darkMode = false;
let contactSending = false;
try {
  language = localStorage.getItem('profile-language') === 'en' ? 'en' : 'zh';
  darkMode = localStorage.getItem('profile-theme') === 'dark';
} catch {
  // The preview also works when the browser does not allow storage.
}

function translate(zh, en) {
  return language === 'zh' ? zh : en;
}

function renderLanguage() {
  document.documentElement.lang = translate('zh-Hant', 'en');
  document.title = translate('葉朔宏 醫師 · 電子名片', 'So Hung Yeh, MD · Digital Card');
  for (const entry of translatedText) {
    entry.element.textContent = entry[language];
  }

  const displayLabels = {
    display: translate('快捷操作與顯示設定', 'Quick actions and display settings'),
    joinLine: translate('加入 LINE', 'Add on LINE'),
    shareCard: translate('分享名片', 'Share Card'),
    close: translate('關閉', 'Close'),
    shareText: translate('要複製的文字', 'Text to copy'),
    copyLine: translate('複製 LINE 帳號', 'Copy LINE ID'),
    copyEmail: translate('複製 Email', 'Copy email address'),
  };
  for (const control of document.querySelectorAll('[data-label]')) {
    control.setAttribute('aria-label', displayLabels[control.dataset.label]);
  }

  languageButton.textContent = translate('EN', 'ZH');
  languageButton.setAttribute('aria-label', translate('Switch to English', 'Switch to Traditional Chinese'));
  vcardLink.setAttribute('href', translate('./so-hung-yeh.vcf', './so-hung-yeh-en.vcf'));
  if (contactMethod) contactMethod.placeholder = translate('手機 / Email', 'Phone / Email');
  contactStatus.textContent = '';
  contactFormStatus.textContent = '';
  renderTheme();
}

function renderTheme() {
  document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  themeButton.setAttribute('aria-label', translate('深色模式', 'Dark mode'));
  themeButton.setAttribute('aria-pressed', String(darkMode));
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Keep the preference in memory for this visit.
  }
}

languageButton.addEventListener('click', () => {
  language = translate('en', 'zh');
  renderLanguage();
  savePreference('profile-language', language);
});

themeButton.addEventListener('click', () => {
  darkMode = !darkMode;
  renderTheme();
  savePreference('profile-theme', darkMode ? 'dark' : 'light');
});

function showDialog(title, description, shareContent = '') {
  byId('modal-title').textContent = title;
  byId('modal-description').textContent = description;
  shareText.value = shareContent;
  shareText.hidden = !shareContent;
  copyButton.hidden = !shareContent;
  status.textContent = '';
  dialog.showModal();
}

for (const activeDialog of document.querySelectorAll('dialog')) {
  activeDialog.querySelector('[data-dialog-close]').addEventListener('click', () => activeDialog.close());
  activeDialog.addEventListener('click', (event) => {
    if (event.target !== activeDialog) return;

    const { left, right, top, bottom } = activeDialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      activeDialog.close();
    }
  });
}

function clinicMonthLabel(slot) {
  return translate(slot.month + ' 月', englishMonths[slot.month - 1]);
}

function clinicSlotLabel(slot) {
  const weekday = translate(...weekdays[slot.weekday - 1]);
  const period = slot.period === 'am' ? translate('上午', 'AM') : translate('下午', 'PM');
  return translate(
    weekday + period + ' · 第 ' + slot.clinic + ' 診',
    weekday + ' ' + period + ' · Clinic ' + slot.clinic,
  );
}

function clinicWeekLabel(weeks) {
  return weeks === 'odd'
    ? translate('單週（第 1、3、5 週）', 'Odd weeks (1, 3, 5)')
    : translate('雙週（第 2、4 週）', 'Even weeks (2, 4)');
}

function renderClinicSchedule() {
  const dateParts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: 'numeric',
  }).formatToParts(new Date());
  const year = Number(dateParts.find(part => part.type === 'year').value);
  const month = Number(dateParts.find(part => part.type === 'month').value);
  const currentSlot = clinicSchedule.find(slot => slot.year === year && slot.month === month);
  const currentSummary = byId('clinic-current');
  currentSummary.hidden = !currentSlot;
  if (currentSlot) {
    byId('clinic-current-month').textContent = translate(
      '本月門診 · ' + year + ' 年 ' + clinicMonthLabel(currentSlot),
      'This month · ' + clinicMonthLabel(currentSlot) + ' ' + year,
    );
    byId('clinic-current-slot').textContent = clinicSlotLabel(currentSlot);
    const weekLabel = byId('clinic-current-weeks');
    weekLabel.hidden = !currentSlot.weeks;
    weekLabel.textContent = currentSlot.weeks ? clinicWeekLabel(currentSlot.weeks) : '';
  }

  const formatMonth = (slot) => slot.year + '.' + String(slot.month).padStart(2, '0');
  byId('clinic-schedule-range').textContent = formatMonth(clinicSchedule[0]) + '–' + formatMonth(clinicSchedule.at(-1));
  const months = byId('clinic-months');
  months.replaceChildren();
  for (const scheduleYear of new Set(clinicSchedule.map(slot => slot.year))) {
    const heading = document.createElement('h4');
    heading.className = 'clinic-year';
    heading.textContent = String(scheduleYear);
    const list = document.createElement('ul');
    list.className = 'clinic-month-list';
    for (const slot of clinicSchedule.filter(entry => entry.year === scheduleYear)) {
      const row = document.createElement('li');
      row.className = 'clinic-month-row';
      if (slot === currentSlot) row.setAttribute('aria-current', 'date');

      const monthLabel = document.createElement('span');
      monthLabel.className = 'clinic-month-label';
      monthLabel.textContent = clinicMonthLabel(slot);
      const visit = document.createElement('span');
      visit.className = 'clinic-visit';
      const time = document.createElement('span');
      time.textContent = clinicSlotLabel(slot);
      visit.append(time);
      if (slot.weeks) {
        const week = document.createElement('span');
        week.className = 'clinic-week-label';
        week.textContent = clinicWeekLabel(slot.weeks);
        visit.append(week);
      }
      row.append(monthLabel, visit);
      list.append(row);
    }
    months.append(heading, list);
  }
}

function showClinic() {
  renderClinicSchedule();
  clinicDialog.showModal();
  clinicDialog.querySelector('.clinic-scroll').scrollTop = 0;
}

byId('appointment').addEventListener('click', showClinic);
byId('clinic').addEventListener('click', showClinic);

clinicDialog.addEventListener('close', () => {
  const url = new URL(window.location.href);
  if (url.searchParams.get('open') !== 'clinic') return;

  url.searchParams.delete('open');
  window.history.replaceState(window.history.state, '', url.href);
});

function syncContactSubmit() {
  const nameComplete = !contactName?.required || Boolean(contactName.value.trim());
  contactSubmit.disabled = contactSending || !nameComplete || !contactMessage.value.trim();
}

byId('contact').addEventListener('click', () => {
  contactFormStatus.textContent = '';
  contactDialog.showModal();
  syncContactSubmit();
});

contactForm.addEventListener('input', syncContactSubmit);
contactForm.addEventListener('change', syncContactSubmit);
contactForm.addEventListener('focusin', syncContactSubmit);
window.addEventListener('pageshow', syncContactSubmit);
syncContactSubmit();

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (contactSending) return;

  const fields = new FormData(contactForm);
  const name = String(fields.get('name') ?? '').trim();
  const message = String(fields.get('message') ?? '').trim();
  if (contactName?.required && !name) {
    contactFormStatus.textContent = translate('請填寫姓名。', 'Enter your name.');
    contactName.focus();
    return;
  }
  if (!message) {
    contactFormStatus.textContent = translate('請填寫留言內容。', 'Enter a message.');
    contactMessage.focus();
    return;
  }

  if (!deliveryUrl) {
    contactFormStatus.textContent = translate(
      '留言服務尚未啟用，請稍後再試。',
      'The message service is not active yet. Try again later.',
    );
    return;
  }

  const payload = { message };
  const contact = String(fields.get('contact') ?? '').trim();
  if (name) payload.name = name;
  if (contact) payload.contact = contact;

  // Set the form's delivery URL after connecting a service that accepts this JSON and sends it to the inbox.
  contactSending = true;
  contactSubmit.setAttribute('aria-busy', 'true');
  syncContactSubmit();
  contactFormStatus.textContent = translate('正在送出留言…', 'Sending your message…');
  try {
    const response = await fetch(deliveryUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('The service did not accept the message');
    contactForm.reset();
    contactFormStatus.textContent = translate('留言已送出。', 'Message sent.');
  } catch {
    contactFormStatus.textContent = translate('目前無法送出，請稍後再試。', 'Unable to send right now. Try again later.');
  } finally {
    contactSending = false;
    contactSubmit.removeAttribute('aria-busy');
    syncContactSubmit();
  }
});

function getPublicProfileUrl() {
  const url = new URL(window.location.href);
  if (url.protocol !== 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) return '';
  url.search = '';
  url.hash = '';
  return url.href;
}

async function shareCard() {
  const title = translate('葉朔宏 醫師｜電子名片', 'So Hung Yeh, MD | Digital Card');
  const publicUrl = getPublicProfileUrl();
  const contactText = [title, institution.textContent, position.textContent, 'Email: ' + email, 'LINE: ' + lineId].join('\n');
  const shareData = publicUrl ? { title, url: publicUrl } : { title, text: contactText };
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  showDialog(
    translate('分享名片', 'Share Card'),
    publicUrl
      ? translate('複製名片連結，貼到 LINE、簡訊或 Email。', 'Copy the card link and paste it into LINE, a text message or email.')
      : translate('目前可分享名片文字。名片上線後，這裡會提供可開啟的連結。', 'Share the card details for now. A link will be available when the site goes live.'),
    publicUrl || contactText,
  );
}

for (const button of document.querySelectorAll('[data-share-card]')) {
  button.addEventListener('click', shareCard);
}

for (const button of document.querySelectorAll('[data-copy-contact]')) {
  button.addEventListener('click', async () => {
    const detail = byId(button.dataset.copyContact).textContent.trim();
    contactStatus.textContent = '';
    try {
      await navigator.clipboard.writeText(detail);
      contactStatus.textContent = translate('已複製 ', 'Copied ') + detail;
    } catch {
      showDialog(
        translate('複製聯絡資料', 'Copy contact detail'),
        translate('請選取並複製以下資料。', 'Select and copy the detail below.'),
        detail,
      );
    }
  });
}

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareText.value);
    status.textContent = translate('已複製文字', 'Text copied');
  } catch {
    shareText.focus();
    shareText.select();
    status.textContent = translate('請複製已選取的文字', 'Copy the selected text');
  }
});

vcardLink.addEventListener('click', () => {
  byId('vcard-hint').hidden = false;
});

renderLanguage();

if (new URLSearchParams(window.location.search).get('open') === 'clinic') {
  showClinic();
}
