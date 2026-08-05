const sizeClasses = {
  9: 'h-9 w-9',
  11: 'h-11 w-11',
  12: 'h-12 w-12',
  20: 'h-20 w-20',
}

/**
 * Square gold-bordered frame used around icons and initials.
 */
export default function IconFrame({ size = 12, className = '', children }) {
  return (
    <div
      className={`flex ${sizeClasses[size]} items-center justify-center border border-gold/30 ${className}`}
    >
      {children}
    </div>
  )
}
