import React from 'react';
import MenuList from './MenuList';

function Menu() {
  
  return (
    <nav id="menu">
      <div className="inner">
        <h2>Menu</h2>
        <ul className="links">
          <MenuList />
        </ul>
        <a href="#home" className="close">Close</a>
      </div>
    </nav>
  );
}

export default Menu;