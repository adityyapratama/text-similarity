'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/',           label: 'Prediksi'       },
  { href: '/dataset',    label: 'Dataset'        },
  { href: '/evaluation', label: 'Evaluasi Model' },
]

export default function NavLinks() {
  const pathname = usePathname()

  return (
    <nav className="space-y-0.5">
      {navItems.map(({ href, label }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className={`block px-2 py-1.5 text-sm rounded-md transition-colors ${
              active
                ? 'bg-neutral-100 text-neutral-900 font-medium'
                : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'
            }`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
