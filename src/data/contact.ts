import type { ContactSectionData } from '@/types'

const web3formsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim()

export const contactData: ContactSectionData = {
  sectionTitle: 'Get in touch',
  pageTitle: 'Get in Touch',
  pageSubtitle:
    'Have a project in mind, an internship or role opportunity, or just want to say hello? Send a message below.',
  infoCards: [
    {
      id: 'email',
      title: 'Email',
      value: 'mananpatel7310@gmail.com',
      href: 'mailto:mananpatel7310@gmail.com',
    },
    {
      id: 'location',
      title: 'Location',
      value: 'Ahmedabad, Gujarat, India',
    },
    {
      id: 'socials',
      title: 'Socials',
      value: 'github · linkedin · email · twitter',
    },
  ],
  form: {
    title: 'send a message',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message here...',
    submitLabel: 'send a message',
    submittingLabel: 'Sending...',
    successMessage: 'Message sent successfully. Thank you for reaching out!',
    errorMessage: 'Unable to send message right now. Please try again or email directly.',
    missingKeyMessage:
      'Contact form is not configured yet (missing VITE_WEB3FORMS_ACCESS_KEY in .env).',
    web3formsEndpoint: 'https://api.web3forms.com/submit',
    web3formsAccessKey: web3formsKey,
  },
}
