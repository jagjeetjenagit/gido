import React from 'react';

interface HeaderProps {
  logo?: string;
}

export const Header: React.FC<HeaderProps> = ({ logo }) => {
  return (
    <header className="header">
      {logo && <img src={logo} alt="Logo" className="logo" />}
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
};
