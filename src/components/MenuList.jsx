import React from 'react';
import Link from 'next/link';

function MenuList () {
  return (
  <>
    <li><Link href="/#home">Home</Link></li>
    <li><Link href="/#experience">Experience</Link></li>
    <li><Link href="/#project-snapshots">Projects</Link></li>
    <li><Link href="#contact">Contact Me</Link></li>
  </>
  );
}

export default MenuList;