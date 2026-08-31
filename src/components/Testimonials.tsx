import { styled, Container, Icon } from "@washingtonpost/wpds-ui-kit";
import StarFull from "@washingtonpost/wpds-assets/asset/star-full";

const testimonials = [
  {
    text: "Делали ремонт двушки под ключ. Смета не изменилась ни на рубль, сдали на неделю раньше. Качество — как на фото в портфолио, никаких сюрпризов.",
    author: "Марина и Алексей К.",
    project: "Квартира 72 м², ЖК «Садовые кварталы»",
  },
  {
    text: "Заказывали только дизайн-проект. Ребята влетели в бюджет, придумали решение для ниши, которую мы год не могли использовать. Чертежи — мечта прораба.",
    author: "Игорь Демченко",
    project: "Дизайн-проект, 54 м²",
  },
  {
    text: "Переделывали санузел после другого подрядчика. Приехали, всё замерили, за 10 дней сделали то, что предыдущие «мастера» мурыжили три месяца.",
    author: "Екатерина С.",
    project: "Санузел, 14 м²",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <Container maxWidth="xl" css={{ alignItems: "stretch" }}>
        <SectionHeader>
          <SectionEyebrow>Отзывы</SectionEyebrow>
          <SectionTitle>Что говорят клиенты</SectionTitle>
        </SectionHeader>

        <TestimonialGrid>
          {testimonials.map((t, i) => (
            <TestimonialCard key={i}>
              <Stars>
                {[...Array(5)].map((_, j) => (
                  <Icon key={j} size="150" label="" css={{ color: "$spark100" }}>
                    <StarFull />
                  </Icon>
                ))}
              </Stars>
              <Quote>{t.text}</Quote>
              <Author>
                <AuthorName>{t.author}</AuthorName>
                <AuthorProject>{t.project}</AuthorProject>
              </Author>
            </TestimonialCard>
          ))}
        </TestimonialGrid>
      </Container>
    </Section>
  );
}

const Section = styled("section", {
  paddingY: "$600",
  backgroundColor: "$gray500",
});

const SectionHeader = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$100",
  marginBottom: "$400",
});

const SectionEyebrow = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$spark100",
  textTransform: "uppercase",
  letterSpacing: "0.12em",
});

const SectionTitle = styled("h2", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$300",
  lineHeight: "$headline",
  color: "$primary",
  margin: 0,
  letterSpacing: "-0.02em",
  "@notSm": {
    fontSize: "$400",
  },
});

const TestimonialGrid = styled("div", {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "$200",
  width: "100%",
  "@notSm": {
    gridTemplateColumns: "repeat(3, 1fr)",
  },
});

const TestimonialCard = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$150",
  padding: "$250",
  backgroundColor: "$background",
  borderRadius: "$075",
  border: "1px solid $outline",
});

const Stars = styled("div", {
  display: "flex",
  gap: "$025",
});

const Quote = styled("p", {
  fontFamily: "$body",
  fontSize: "$112",
  lineHeight: "$body",
  color: "$onBackground",
  margin: 0,
  flex: 1,
});

const Author = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$025",
  paddingTop: "$150",
  borderTop: "1px solid $outline",
});

const AuthorName = styled("span", {
  fontFamily: "$meta",
  fontWeight: "$bold",
  fontSize: "$100",
  color: "$primary",
});

const AuthorProject = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onBackground-subtle",
});
