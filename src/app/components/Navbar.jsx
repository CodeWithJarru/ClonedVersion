'use client'
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "FAQ", path: "/faq" },
    { name: "Project", path: "/project" },
    { name: "Service", path: "/service" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav>
      <div className="brand">
        HomeGuard
      </div>

      <ul className='links'>
        {links.map((link) => {
          const isActive = pathname.startsWith(link.path) && link.path !== "/"
            ? true
            : pathname === link.path;

          return (
            <li key={link.path}>
              <Link
                href={link.path}
                className={`${
                  isActive
                    ? "active"
                    : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>

      <div>
        <button className="btn bg-blue-600 text-white px-4 py-2 rounded">
          Get Started
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
