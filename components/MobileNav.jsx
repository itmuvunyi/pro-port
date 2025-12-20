"use client";

import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CiMenuFries } from 'react-icons/ci';

const Links = [
  { name: 'home', path: '/home' },
  { name: 'services', path: '/services' },
  { name: 'resume', path: '/resume' },
  { name: 'work', path: '/work' },
  { name: 'contact', path: '/contact' },
];

const MobileNav = () => {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className='text-[32px] text-accent-custom' />
      </SheetTrigger>

      <SheetContent className="flex flex-col">
        {/* Logo */}
        <div className="mt-32 mb-40 text-center text-2xl">
          <Link href="/home">
            <h1 className='text-4xl font-semibold'>
              Logger <span className='text-accent-custom'>.</span>
            </h1>
          </Link>
        </div>

        <nav className='flex flex-col justify-center items-center gap-8'>
          {Links.map((link, index) => (
            <Link
              href={link.path} 
              key={index}
              className={`${link.path === pathname ? "text-accent-custom border-b-2 border-accent-custom" : ""} text-xl capitalize hover:text-accent-custom transition-all`} // ✅ fixed: conditional class
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
