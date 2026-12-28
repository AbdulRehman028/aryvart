import { contactDetails, getHome, type Locale } from "@/content";
import { Icon } from "./Icon";

export function ContactDetails({ locale }: { locale: Locale }) {
  const { street, postalCode, city, email } = contactDetails;
  return (
    <address className="contact-details">
      <span>
        <Icon name="pin" />
        <span>
          {`${street}, ${postalCode}\u00a0${city}, ${getHome(locale).countries[0]}`}
        </span>
      </span>
      <a href={`mailto:${email}`}>
        <Icon name="mail" />
        {email}
      </a>
    </address>
  );
}
