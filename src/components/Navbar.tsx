import { useEffect, useState } from "react";
import { styled, Container, Button, Icon } from "@washingtonpost/wpds-ui-kit";
import Menu from "@washingtonpost/wpds-assets/asset/menu";
import Close from "@washingtonpost/wpds-assets/asset/close";
import Phone from "@washingtonpost/wpds-assets/asset/phone";

interface NavbarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const navLinks = [
  { label: "Услуги", href: "#services" },
  { label: "Проекты", href: "#portfolio" },
  { label: "Этапы", href: "#process" },
  { label: "Отзывы", href: "#testimonials" },
  { label: "Контакты", href: "#contact" },
];

export function Navbar({ menuOpen, setMenuOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Nav scrolled={scrolled}>
        <Container maxWidth="xl" css={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", py: "$050" }}>
          <Logo>
            <LogoMark>А</LogoMark>
            <LogoText>АРХИДЭО</LogoText>
          </Logo>

          <NavLinks>
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href} onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, link.href)}>
                {link.label}
              </NavLink>
            ))}
          </NavLinks>

          <NavActions>
            <Button variant="primary" density="compact" as="a" href="#contact" onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, "#contact")}>
              <Icon size="100" label="" css={{ color: "$onPrimary" }}>
                <Phone />
              </Icon>
              Заказать звонок
            </Button>
            <MenuButton onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню">
              <Icon size="200" label="Меню">
                {menuOpen ? <Close /> : <Menu />}
              </Icon>
            </MenuButton>
          </NavActions>
        </Container>
      </Nav>

      {menuOpen && (
        <MobileMenu>
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, link.href)}>
              {link.label}
            </NavLink>
          ))}
          <Button variant="cta" css={{ mt: "$150", width: "100%" }} as="a" href="#contact" onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, "#contact")}>
            Заказать звонок
          </Button>
        </MobileMenu>
      )}
    </>
  );
}

const Nav = styled("nav", {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: "$shell",
  backgroundColor: "$background",
  borderBottom: "1px solid transparent",
  transition: "border-color 0.3s ease, box-shadow 0.3s ease",
  variants: {
    scrolled: {
      true: {
        borderBottom: "1px solid $outline",
        boxShadow: "$100",
      },
      false: {},
    },
  },
});

const Logo = styled("a", {
  display: "flex",
  alignItems: "center",
  gap: "$075",
  cursor: "pointer",
  textDecoration: "none",
  color: "$onBackground",
});

const LogoMark = styled("span", {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "$300",
  height: "$300",
  borderRadius: "$050",
  backgroundColor: "$primary",
  color: "$onPrimary",
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$150",
  flexShrink: 0,
});

const LogoText = styled("span", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$125",
  letterSpacing: "0.05em",
});

const NavLinks = styled("div", {
  display: "none",
  alignItems: "center",
  gap: "$200",
  "@notSm": {
    display: "flex",
  },
});

const NavLink = styled("a", {
  fontFamily: "$meta",
  fontSize: "$087",
  fontWeight: "$regular",
  color: "$onBackground",
  textDecoration: "none",
  cursor: "pointer",
  transition: "color 0.2s ease",
  "&:hover": {
    color: "$cta",
  },
});

const NavActions = styled("div", {
  display: "flex",
  alignItems: "center",
  gap: "$100",
});

const MenuButton = styled("button", {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "$onBackground",
  padding: "$025",
  borderRadius: "$050",
  "@notSm": {
    display: "none",
  },
});

const MobileMenu = styled("div", {
  position: "fixed",
  top: "$400",
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "$background",
  zIndex: "$shell",
  display: "flex",
  flexDirection: "column",
  padding: "$200",
  gap: "$150",
  "@notSm": {
    display: "none",
  },
});
