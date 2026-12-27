import React from 'react';
import Link from 'next/link';

function Header() {
  return (
    <header id="header" className="alt">
      <h1><Link href="/#">Fausto Rendon</Link></h1>
      <nav>
        <a href="#menu">Menu</a>
      </nav>
    </header>
  );
}

export default Header;