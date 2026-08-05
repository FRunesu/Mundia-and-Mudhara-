const toneClasses = {
  light: 'border-border-light text-ink-dim',
  dark: 'border-white/15 text-white/70',
}

const sizeClasses = {
  9: 'h-9 w-9',
  10: 'h-10 w-10',
}

/**
 * Square icon-only link. External hrefs open in a new tab.
 */
export default function IconLink({
  href,
  label,
  size = 9,
  tone = 'light',
  className = '',
  children,
}) {
  const external = href.startsWith('http')

  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`flex ${sizeClasses[size]} items-center justify-center border transition-all hover:border-gold hover:text-gold ${toneClasses[tone]} ${className}`}
    >
      {children}
    </a>
  )
}
