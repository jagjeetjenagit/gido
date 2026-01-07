import React from 'react';

interface NavigationLinkProps {
  href: string;
  label: string;
  isActive?: boolean;
}

export const NavigationLink: React.FC<NavigationLinkProps> = ({
  href,
  label,
  isActive,
}) => {
  return (
    <a href={href} className={isActive ? 'active' : ''}>
      {label}
    </a>
  );
};
