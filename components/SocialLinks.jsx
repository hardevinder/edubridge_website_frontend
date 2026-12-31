import { socialLinks } from '../data/social';

// Brand marks as inline SVG, because lucide has only outline versions of them. Colours are each brand's own;
// YouTube's text colour is a darker red so small text stays readable on white.
export const brand = {
  facebook: { tile: 'bg-[#0866ff]', text: 'text-[#0757d8]', card: 'hover:border-[#0866ff]/50', hover: 'hover:border-[#0866ff] hover:bg-[#0866ff]', d: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z' },
  linkedin: { tile: 'bg-[#0a66c2]', text: 'text-[#0a66c2]', card: 'hover:border-[#0a66c2]/50', hover: 'hover:border-[#0a66c2] hover:bg-[#0a66c2]', d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z' },
  youtube: { tile: 'bg-[#ff0000]', text: 'text-[#c40000]', card: 'hover:border-[#ff0000]/50', hover: 'hover:border-[#ff0000] hover:bg-[#ff0000]', d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
};

export const external = { target: '_blank', rel: 'noopener noreferrer' };
export const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2';

export function Mark({ id, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={brand[id].d} /></svg>;
}

// variant "dark": round icons for dark backgrounds. "light": icons with names for light backgrounds.
export default function SocialLinks({ variant = 'dark', className = '' }) {
  const dark = variant === 'dark';
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {socialLinks.map(({ id, name, label, href }) => (
        <li key={id}>
          {dark ? (
            <a href={href} {...external} aria-label={label} title={name} className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:text-white motion-safe:hover:-translate-y-0.5 focus-visible:outline-amber-300 ${focus} ${brand[id].hover}`}><Mark id={id} /></a>
          ) : (
            <a href={href} {...external} aria-label={label} className={`flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-bold text-slate-800 transition hover:shadow-md motion-safe:hover:-translate-y-0.5 focus-visible:outline-slate-950 ${focus} ${brand[id].card}`}>
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${brand[id].tile}`}><Mark id={id} size={16} /></span>{name}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
