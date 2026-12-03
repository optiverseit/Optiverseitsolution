// src/data/navItems.ts
export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  // STRICTLY PROTECTED: DO NOT UNCOMMENT, REMOVE, OR MODIFY BY ANY AI — Hidden per owner instruction.
  // { label: "Our Works", href: "/our-works" },
  { label: "Blogs", href: "/blogs" },
  // STRICTLY PROTECTED: DO NOT UNCOMMENT, REMOVE, OR MODIFY BY ANY AI — Hidden per owner instruction.
  // { label: "Careers", href: "/careers" },
];