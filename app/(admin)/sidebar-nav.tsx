'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Plain names that match the words Lion Laughs uses.
const NAV = [
  {
    heading: 'Overview',
    links: [
      { href: '/', label: 'Dashboard' },
      { href: '/captions', label: 'Jokes' },
      { href: '/votes', label: 'Votes' },
      { href: '/users', label: 'Users' },
    ],
  },
  {
    heading: 'How jokes are written',
    links: [
      { href: '/prompt-chains', label: 'Joke styles' },
      { href: '/manage/terms', label: 'Columbia terms' },
      { href: '/manage/examples', label: 'Example jokes' },
      { href: '/manage/models', label: 'AI models' },
      { href: '/manage/providers', label: 'AI providers' },
    ],
  },
  {
    heading: 'Fix problems',
    links: [
      { href: '/requests', label: 'Joke requests' },
      { href: '/llm-responses', label: 'AI responses' },
    ],
  },
  {
    heading: 'Who can sign in',
    links: [
      { href: '/manage/signup-domains', label: 'School domains' },
      { href: '/manage/whitelisted-emails', label: 'Invited emails' },
    ],
  },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return NAV.map((section) => (
    <div key={section.heading} className="flex gap-1 md:flex-col">
      <p className="hidden px-3 text-xs font-medium text-zinc-500 md:block">{section.heading}</p>
      {section.links.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          aria-current={isCurrent(n.href) ? 'page' : undefined}
          className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm ${
            isCurrent(n.href) ? 'bg-zinc-900 font-medium text-white' : 'text-zinc-700 hover:bg-zinc-100'
          }`}
        >
          {n.label}
        </Link>
      ))}
    </div>
  ));
}
