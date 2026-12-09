export const CONTACTS = {
  main: {
    label: 'India Main',
    shortCode: 'IN',
    displayPhone: '+91 85600 00600',
    phone: '+918560000600',
    call: 'tel:+918560000600',
    whatsapp: 'https://wa.me/918560000600',
    callLabel: 'Call Us',
    whatsappLabel: 'WhatsApp',
  },
  aiBot: {
    label: 'WhatsApp AI Bot',
    shortCode: 'AI',
    displayPhone: '+91 92160 24667',
    phone: '+919216024667',
    whatsapp: 'https://wa.me/919216024667',
    whatsappLabel: 'Chat with AI Bot',
  },
  dubai: {
    label: 'Dubai Enquiry',
    shortCode: 'UAE',
    displayPhone: '+971 50 102 0519',
    phone: '+971501020519',
    whatsapp: 'https://wa.me/971501020519',
    whatsappLabel: 'Dubai Enquiry',
  },
  us: {
    label: 'US Enquiry',
    shortCode: 'US',
    displayPhone: '+1 408 426 2726',
    phone: '+14084262726',
    call: 'tel:+14084262726',
    callLabel: 'US Enquiry',
  },
  email: {
    display: 'leads[at]avyukta.in',
    actual: 'leads@avyukta.in',
  },
  address: 'Between Mahadev Mandir and Kirana, Bharat Mata Circle, Avyukta IntelliCall, A-26, Laxminarayan Vihar, Vande Mataram Marg, near Kotecha Building, Jaipur, Rajasthan 302020',
};

export const CONTACT_CHANNELS = [
  {
    id: 'india-call',
    shortCode: 'IN',
    title: 'India Main · Call',
    displayPhone: CONTACTS.main.displayPhone,
    href: CONTACTS.main.call,
    icon: 'phone',
    tone: 'fcw-tone-call',
    external: false,
  },
  {
    id: 'india-whatsapp',
    shortCode: 'WA',
    title: 'India Main · WhatsApp',
    displayPhone: CONTACTS.main.displayPhone,
    href: CONTACTS.main.whatsapp,
    icon: 'whatsapp',
    tone: 'fcw-tone-wa',
    external: true,
  },
  {
    id: 'ai-whatsapp',
    shortCode: 'AI',
    title: CONTACTS.aiBot.label,
    displayPhone: CONTACTS.aiBot.displayPhone,
    href: CONTACTS.aiBot.whatsapp,
    icon: 'bot',
    tone: 'fcw-tone-bot',
    external: true,
  },
  {
    id: 'dubai-whatsapp',
    shortCode: 'UAE',
    title: CONTACTS.dubai.label,
    displayPhone: `${CONTACTS.dubai.displayPhone} · WhatsApp`,
    href: CONTACTS.dubai.whatsapp,
    icon: 'whatsapp',
    tone: 'fcw-tone-dubai',
    external: true,
  },
  {
    id: 'us-call',
    shortCode: 'US',
    title: CONTACTS.us.label,
    displayPhone: `${CONTACTS.us.displayPhone} · Voice call only`,
    href: CONTACTS.us.call,
    icon: 'globe',
    tone: 'fcw-tone-us',
    external: false,
  },
];

export function buildWaHref(baseUrl, message) {
  if (!baseUrl || !message) return baseUrl || '';
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}text=${encodeURIComponent(message)}`;
}

export async function copyTextToClipboard(text) {
  let clipboardError;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      clipboardError = error;
    }
  }

  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.setAttribute('readonly', '');
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } finally {
    document.body.removeChild(textArea);
  }

  if (!copied) {
    throw clipboardError || new Error('Clipboard copy was not permitted.');
  }
}
