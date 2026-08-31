import { styled, Container, Icon } from "@washingtonpost/wpds-ui-kit";
import Phone from "@washingtonpost/wpds-assets/asset/phone";
import Email from "@washingtonpost/wpds-assets/asset/email";
import Geopin from "@washingtonpost/wpds-assets/asset/geopin";

export function Footer() {
  return (
    <FooterSection>
      <Container maxWidth="xl" css={{ alignItems: "stretch" }}>
        <FooterGrid>
          <FooterBrand>
            <Logo>
              <LogoMark>А</LogoMark>
              <LogoText>АРХИДЭО</LogoText>
            </Logo>
            <FooterTagline>
              Студия ремонта полного цикла. Проектируем и реализуем
              интерьеры под ключ в Москве и области.
            </FooterTagline>
          </FooterBrand>

          <FooterCol>
            <FooterHeading>Услуги</FooterHeading>
            <FooterLink href="#services">Ремонт под ключ</FooterLink>
            <FooterLink href="#services">Дизайн-проект</FooterLink>
            <FooterLink href="#services">Авторский надзор</FooterLink>
          </FooterCol>

          <FooterCol>
            <FooterHeading>Компания</FooterHeading>
            <FooterLink href="#portfolio">Проекты</FooterLink>
            <FooterLink href="#process">Этапы работы</FooterLink>
            <FooterLink href="#testimonials">Отзывы</FooterLink>
          </FooterCol>

          <FooterCol>
            <FooterHeading>Контакты</FooterHeading>
            <FooterContact href="tel:+74951234567">
              <Icon size="150" label="" css={{ color: "$onPrimary" }}>
                <Phone />
              </Icon>
              +7 (495) 123-45-67
            </FooterContact>
            <FooterContact href="mailto:hello@archideo.ru">
              <Icon size="150" label="" css={{ color: "$onPrimary" }}>
                <Email />
              </Icon>
              hello@archideo.ru
            </FooterContact>
            <FooterContact>
              <Icon size="150" label="" css={{ color: "$onPrimary" }}>
                <Geopin />
              </Icon>
              Москва, Пресненская наб., 12
            </FooterContact>
          </FooterCol>
        </FooterGrid>

        <FooterBottom>
          <FooterCopy>© 2026 АРХИДЭО. Все права защищены.</FooterCopy>
          <FooterLinks>
            <FooterLink href="#">Политика конфиденциальности</FooterLink>
            <FooterLink href="#">Договор оферты</FooterLink>
          </FooterLinks>
        </FooterBottom>
      </Container>
    </FooterSection>
  );
}

const FooterSection = styled("footer", {
  paddingY: "$400",
  backgroundColor: "$primary",
  color: "$onPrimary",
});

const FooterGrid = styled("div", {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "$300",
  width: "100%",
  paddingBottom: "$400",
  borderBottom: "1px solid $alpha200-invert",
  "@notSm": {
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    gap: "$400",
  },
});

const FooterBrand = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$100",
});

const Logo = styled("a", {
  display: "flex",
  alignItems: "center",
  gap: "$075",
  textDecoration: "none",
  color: "$onPrimary",
});

const LogoMark = styled("span", {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "$300",
  height: "$300",
  borderRadius: "$050",
  backgroundColor: "$onPrimary",
  color: "$primary",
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

const FooterTagline = styled("p", {
  fontFamily: "$body",
  fontSize: "$100",
  lineHeight: "$body",
  color: "$onPrimary-subtle",
  margin: 0,
  maxWidth: "280px",
});

const FooterCol = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$100",
});

const FooterHeading = styled("h4", {
  fontFamily: "$meta",
  fontWeight: "$bold",
  fontSize: "$087",
  color: "$onPrimary",
  margin: 0,
  marginBottom: "$050",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
});

const FooterLink = styled("a", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onPrimary-subtle",
  textDecoration: "none",
  cursor: "pointer",
  "&:hover": {
    color: "$onPrimary",
  },
});

const FooterContact = styled("a", {
  display: "flex",
  alignItems: "center",
  gap: "$075",
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onPrimary-subtle",
  textDecoration: "none",
  cursor: "pointer",
  "&:hover": {
    color: "$onPrimary",
  },
});

const FooterBottom = styled("div", {
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "$100",
  paddingTop: "$200",
  "@notSm": {
    flexDirection: "row",
  },
});

const FooterCopy = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onPrimary-subtle",
});

const FooterLinks = styled("div", {
  display: "flex",
  gap: "$200",
});
