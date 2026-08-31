import { styled, Container, Button, Icon } from "@washingtonpost/wpds-ui-kit";
import ArrowRight from "@washingtonpost/wpds-assets/asset/arrow-right";
import StarFull from "@washingtonpost/wpds-assets/asset/star-full";
import Check from "@washingtonpost/wpds-assets/asset/check";

export function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Section>
      <Container maxWidth="xl" css={{ alignItems: "stretch", padding: 0 }}>
        <HeroGrid>
          <HeroContent>
            <Eyebrow>
              <Dot />
              Студия ремонта полного цикла
            </Eyebrow>

            <HeroTitle>
              Ремонт, в котором
              <br />
              <Italic>каждая деталь</Italic> —
              <br />
              продумана
            </HeroTitle>

            <HeroSubtitle>
              Проектируем и реализуем интерьеры под ключ: от планировки и
              чертежей до финального декора. Без шаблонов, без посредников,
              без скрытых платежей.
            </HeroSubtitle>

            <HeroActions>
              <Button variant="primary" onClick={() => scrollTo("#contact")}>
                Рассчитать стоимость
                <Icon size="100" label="" css={{ color: "$onPrimary" }}>
                  <ArrowRight />
                </Icon>
              </Button>
              <Button variant="secondary" isOutline onClick={() => scrollTo("#portfolio")}>
                Смотреть проекты
              </Button>
            </HeroActions>

            <HeroFeatures>
              <Feature>
                <Icon size="150" label="" css={{ color: "$success" }}>
                  <Check />
                </Icon>
                Гарантия 3 года на работы
              </Feature>
              <Feature>
                <Icon size="150" label="" css={{ color: "$success" }}>
                  <Check />
                </Icon>
                Фиксированная смета
              </Feature>
              <Feature>
                <Icon size="150" label="" css={{ color: "$success" }}>
                  <Check />
                </Icon>
                Сдача точно в срок
              </Feature>
            </HeroFeatures>
          </HeroContent>

          <HeroImageWrap>
            <HeroImage src="./hero-interior.webp" alt="Современный отремонтированный интерьер квартиры" />
            <RatingCard>
              <RatingStars>
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} size="150" label="" css={{ color: "$spark100" }}>
                    <StarFull />
                  </Icon>
                ))}
              </RatingStars>
              <RatingText>
                <RatingBig>4.9</RatingBig>
                <RatingSmall>247 отзывов на Яндекс.Услугах</RatingSmall>
              </RatingText>
            </RatingCard>
          </HeroImageWrap>
        </HeroGrid>
      </Container>
    </Section>
  );
}

const Section = styled("section", {
  paddingTop: "$600",
  paddingBottom: "$500",
  backgroundColor: "$background",
});

const HeroGrid = styled("div", {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "$400",
  alignItems: "center",
  width: "100%",
  "@notSm": {
    gridTemplateColumns: "1.1fr 1fr",
    gap: "$500",
  },
});

const HeroContent = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$200",
});

const Eyebrow = styled("div", {
  display: "inline-flex",
  alignItems: "center",
  gap: "$075",
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onBackground-subtle",
  textTransform: "uppercase",
  letterSpacing: "0.12em",
});

const Dot = styled("span", {
  width: "$050",
  height: "$050",
  borderRadius: "50%",
  backgroundColor: "$spark100",
  flexShrink: 0,
});

const HeroTitle = styled("h1", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$350",
  lineHeight: "$headline",
  color: "$primary",
  margin: 0,
  letterSpacing: "-0.02em",
  "@notSm": {
    fontSize: "$500",
  },
});

const Italic = styled("span", {
  fontStyle: "italic",
  color: "$spark100",
});

const HeroSubtitle = styled("p", {
  fontFamily: "$body",
  fontSize: "$125",
  lineHeight: "$body",
  color: "$onBackground-subtle",
  maxWidth: "480px",
  margin: 0,
});

const HeroActions = styled("div", {
  display: "flex",
  flexWrap: "wrap",
  gap: "$100",
});

const HeroFeatures = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$075",
  paddingTop: "$150",
  borderTop: "1px solid $outline",
});

const Feature = styled("div", {
  display: "flex",
  alignItems: "center",
  gap: "$075",
  fontFamily: "$meta",
  fontSize: "$100",
  color: "$onBackground",
});

const HeroImageWrap = styled("div", {
  position: "relative",
  width: "100%",
  aspectRatio: "4 / 5",
  borderRadius: "$100",
  overflow: "hidden",
  boxShadow: "$400",
});

const HeroImage = styled("img", {
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

const RatingCard = styled("div", {
  position: "absolute",
  bottom: "$200",
  left: "$200",
  right: "$200",
  backgroundColor: "$background",
  borderRadius: "$075",
  padding: "$150",
  display: "flex",
  alignItems: "center",
  gap: "$150",
  boxShadow: "$300",
});

const RatingStars = styled("div", {
  display: "flex",
  gap: "$025",
});

const RatingText = styled("div", {
  display: "flex",
  flexDirection: "column",
});

const RatingBig = styled("span", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$200",
  lineHeight: "$headline",
  color: "$primary",
});

const RatingSmall = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onBackground-subtle",
});
