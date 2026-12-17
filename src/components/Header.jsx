const link =
  "mono-label transition-colors hover:text-[#ff6a2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]";

export default function Header() {
  return (
    <header id="top" className="border-b border-[#2b2521]">
      <div className="shell flex items-center justify-between gap-6 py-5">
        <a
          href="#top"
          className="flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
        >
          <span className="text-[15px] font-semibold tracking-[-.01em]">
            Abdallah Ayman
          </span>
          <span className="mono-label hidden text-[11px] sm:inline">
            / front-end developer
          </span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-6 sm:gap-[26px]">
          <a className={`${link} hidden sm:inline`} href="#work">
            Work
          </a>
          <a className={`${link} hidden sm:inline`} href="#about">
            About
          </a>
          <a className={`${link} hidden sm:inline`} href="#contact">
            Contact
          </a>
          <a className={`${link} flex items-center gap-2 whitespace-nowrap text-[#f4eee6]`} href="#contact">
            <span
              aria-hidden="true"
              className="block size-1.5 rounded-full bg-[#ff6a2b]"
            />
            Open to work
          </a>
        </nav>
      </div>
    </header>
  );
}
