/**
 * Site-wide values. Edit here, never hard-code these in components.
 */

export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  name: 'Moonrover IT',
  tagline: 'Broken it. Fixed it.',
  description:
    'Local IT consulting and break/fix in Port Townsend, WA: hardware repair, software and network troubleshooting, data backup and recovery, and self-hosting setup.',
  url: 'https://moonrover.it',

  email: 'gabriel@moonrover.it',
  phone: {
    display: '360-821-9826',
    e164: '+13608219826',
  },

  location: {
    city: 'Port Townsend',
    region: 'WA',
    postalCode: '98368',
    country: 'US',
    areaServed: 'Port Townsend, WA and Jefferson County',
  },

  // Placeholder until real hours are set.
  hours: 'By appointment',

  pricing: {
    hourly: 100,
    minimum: 50,
    currency: 'USD',
    summary: '$100/hr, $50 minimum, plus parts, unless a flat price is quoted.',
    notes: [
      'Sliding-scale pricing available on request for low-income clients.',
      'Approval is requested before any task expected to exceed $100, before replacing parts, erasing or reinstalling a drive, or performing data recovery.',
      'Payment is due when the job is complete.',
    ],
  },

  requestMethods: ['In person', 'Phone', 'Text', 'Email', 'Website form'],

  nav: [
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],

  footerNav: [
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy', href: '/privacy' },
  ] satisfies NavLink[],

  contactForm: {
    // Contact Worker URL and Turnstile site key. Empty until the Worker ships;
    // the form then falls back to opening the visitor's mail app.
    endpoint: '',
    turnstileSiteKey: '',
  },
} as const;

export const telHref = `tel:${site.phone.e164}`;
export const smsHref = `sms:${site.phone.e164}`;
export const mailHref = `mailto:${site.email}`;
