import { COPY, CONTACT } from '../config/loanConfig';

export default function ContactCard() {
  const phoneHref = `tel:${CONTACT.phone.replace(/\s/g, '')}`;

  return (
    <footer className="contact">
      <p className="contact__heading">{COPY.contactHeading}</p>
      <p className="contact__name">{CONTACT.name}</p>
      <p className="contact__role">{CONTACT.role}</p>
      <p className="contact__links">
        <a href={phoneHref}>{CONTACT.phone}</a>
        <a href={`https://${CONTACT.website}`} target="_blank" rel="noreferrer">
          {CONTACT.website}
        </a>
      </p>
    </footer>
  );
}
