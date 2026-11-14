import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FOOTER, NAV_ITEMS, PRODUCTS } from '../../config/content';
import { SITE } from '../../config/site.config';
import { mailtoHref, telHref, whatsappUrl } from '../../core/contact-links';
import { Logo } from '../../shared/logo/logo';

@Component({
  selector: 'app-site-footer',
  imports: [Logo],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly site = SITE;
  protected readonly statement = FOOTER.statement;
  protected readonly nav = NAV_ITEMS;
  protected readonly products = PRODUCTS;
  protected readonly year = new Date().getFullYear();
  protected readonly tel = telHref();
  protected readonly mailto = mailtoHref();
  protected readonly whatsapp = whatsappUrl();
}
