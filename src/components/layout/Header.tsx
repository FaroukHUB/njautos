import Link from "next/link";
import { company, contactHref } from "@/config/company";
import { CallLink } from "@/components/ui/CallLink";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { mainNav } from "./nav";

export function Header() {
  const tel = contactHref();
  const whatsapp = tel?.startsWith("https://wa.me/");
  return (
    <header className="sticky top-0 z-30 border-b border-lime/25 bg-ink">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <div className="relative mx-auto flex h-[4.75rem] max-w-6xl sm:h-[6rem] items-center justify-between gap-2 px-4 sm:gap-4">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-[0.9rem] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-lime"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {tel && company.phone ? (
            <CallLink
              href={tel}
              placement="header"
              ariaLabel={whatsapp ? `Écrire sur WhatsApp au ${company.phone.value}` : `Appeler le ${company.phone.value}`}
              className="phone-key h-11 w-11 justify-center sm:h-auto sm:w-auto sm:justify-start sm:gap-2.5 sm:py-1.5 sm:pl-1.5 sm:pr-4"
            >
              <span className="phone-key__icon h-8 w-8 bg-transparent text-ink sm:bg-ink sm:text-lime" aria-hidden="true">
                {whatsapp ? <WhatsAppIcon className="h-4 w-4" /> : <PhoneIcon className="h-4 w-4" />}
              </span>
              <span className="hidden whitespace-nowrap text-base font-bold tabular-nums sm:inline">
                {company.phone.value}
              </span>
            </CallLink>
          ) : null}
          <MobileNav items={mainNav} />
        </div>
      </div>
    </header>
  );
}
