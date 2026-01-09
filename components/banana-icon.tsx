export function BananaIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M52 12C52 12 48 8 40 10C32 12 24 20 20 32C16 44 18 52 22 54C26 56 32 52 38 44C44 36 50 24 52 16C52 16 52 12 52 12Z"
        fill="#FFE135"
        stroke="#E6C700"
        strokeWidth="2"
      />
      <path d="M40 10C40 10 44 12 46 16" stroke="#8B7355" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 48C24 48 22 52 22 54" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function BananaDecoration({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute pointer-events-none opacity-20 ${className}`}>
      <BananaIcon className="w-24 h-24 rotate-45" />
    </div>
  )
}
