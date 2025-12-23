interface NavLinkProps {
  href: string;
  label: string;
}

const NavLink = ({ href, label }: NavLinkProps) => {
  return (
    <a href={href} className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors">
      {label}
    </a>
  );
};

export default NavLink;
