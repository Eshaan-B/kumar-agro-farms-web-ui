import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT } from '../../config/content';
import { SITE } from '../../config/site.config';
import { mailtoHref, telHref, whatsappUrl } from '../../core/contact-links';
import { RevealDirective } from '../../core/reveal.directive';
import { Icon, IconName } from '../../shared/icon/icon';
import { SectionHeading } from '../../shared/section-heading/section-heading';

interface ContactChannel {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly href: string | null;
  readonly icon: IconName;
  readonly external?: boolean;
}

const { contact } = SITE;

@Component({
  selector: 'app-contact',
  imports: [Icon, SectionHeading, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly content = CONTACT;
  protected readonly configured = contact.configured;
  protected readonly whatsapp = whatsappUrl();

  protected readonly channels: readonly ContactChannel[] = [
    {
      id: 'phone',
      label: 'Call us',
      value: contact.phoneDisplay,
      href: telHref(),
      icon: 'telephone',
    },
    {
      id: 'email',
      label: 'Email us',
      value: contact.email,
      href: mailtoHref(),
      icon: 'envelope',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: 'Message us on WhatsApp',
      href: whatsappUrl(),
      icon: 'whatsapp',
      external: true,
    },
    {
      id: 'location',
      label: 'Visit',
      value: contact.location,
      href: contact.configured
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.location)}`
        : null,
      icon: 'location',
      external: true,
    },
  ];
}
