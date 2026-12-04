
import { profile, heroHighlights, socialLinks as socials } from "../data/portfolio";
import { Icon, BrandIcon } from "./Icons";


function PassportPhoto() {
  return (
    <div className="h-[124px] w-24 shrink-0 overflow-hidden rounded-xl border-[3px] border-[#dce8ff] bg-white shadow-[0_8px_20px_rgba(22,104,227,0.18)] sm:h-36 sm:w-28 sm:border-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={profile.photo}
        alt={`${profile.firstName} ${profile.lastName}`}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-[#f2f7ff] to-[#f8fbff]">
      <div className="container-x grid gap-7 pt-6 lg:grid-cols-[1fr_340px] lg:items-center lg:gap-16 lg:pt-0">

        <div className="lg:py-14">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="lg:hidden">
              <PassportPhoto />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[13px] text-navy sm:text-[14px]">
                <span className="h-px w-5 bg-brand" />
                Hello, I&apos;m
              </div>
              <h1 className="mt-1 whitespace-nowrap text-[length:clamp(21px,6.9vw,27px)] font-extrabold leading-[1.1] tracking-tight sm:mt-2 sm:text-[40px] lg:text-[54px]">
                <span className="text-[#0b2a73]">{profile.firstName}</span>{" "}
                <span className="text-brand">{profile.lastName}</span>
              </h1>
              <p className="mt-1.5 text-[15px] font-semibold text-navy sm:mt-2 sm:text-[22px]">
                {profile.role}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-[480px] text-[14px] leading-[1.75] text-ink lg:mt-4">
            {profile.intro}
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-4 lg:mt-6">
            <a
              href="#projects"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-3 py-3 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(22,104,227,0.28)] transition hover:bg-brand-dark sm:flex-none sm:px-6"
            >
              View My Projects <Icon name="arrowRight" size={15} />
            </a>
            <a
              href="#contact"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-brand bg-white px-3 py-3 text-[13px] font-semibold text-brand transition hover:bg-soft sm:flex-none sm:px-6"
            >
              <Icon name="mail" size={16} /> Contact Me
            </a>
          </div>

          <div className="mt-5 flex justify-between sm:justify-start sm:gap-3 lg:mt-7">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target={s.name === "mail" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-navy transition hover:border-brand hover:text-brand sm:h-10 sm:w-10"
              >
                <Icon name={s.name} size={17} />
              </a>
            ))}
          </div>
        </div>


        <div className="pb-10 lg:py-14">
          <div className="flex items-center gap-4">

            <div className="hidden lg:block">
              <PassportPhoto />
            </div>
            <p className="border-l-2 border-brand pl-3 text-[15px] font-semibold leading-snug text-navy">
              Turning{" "}
              <br className="hidden lg:block" />
              ideas into{" "}
              <br className="hidden lg:block" />
              real solutions
            </p>
          </div>


          <ul className="mt-4 grid grid-cols-3 gap-2.5 lg:mt-8 lg:block lg:space-y-5">
            {heroHighlights.map((h) => (
              <li
                key={h.label}
                className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white px-2 py-3.5 text-center lg:flex-row lg:gap-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:text-left"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-soft text-brand ring-1 ring-line lg:h-11 lg:w-11 lg:bg-white">
                  {h.icon === "flutter" ? (
                    <BrandIcon name="flutter" size={24} />
                  ) : (
                    <Icon name={h.icon} size={21} />
                  )}
                </span>
                <span className="text-[12px] font-medium leading-tight text-ink lg:text-[14px] lg:font-normal">
                  {h.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
