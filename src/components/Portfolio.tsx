import { styled, Container, Button, Icon } from "@washingtonpost/wpds-ui-kit";
import ArrowRight from "@washingtonpost/wpds-assets/asset/arrow-right";

const projects = [
  {
    image: "./living-room.webp",
    title: "Квартира на Кутузовском",
    subtitle: "98 м² · Современная классика",
    tag: "Под ключ",
  },
  {
    image: "./kitchen.webp",
    title: "Кухня-гостиная в Хамовниках",
    subtitle: "45 м² · Минимализм",
    tag: "Дизайн + ремонт",
  },
  {
    image: "./bathroom.webp",
    title: "Санузел в Пироговской",
    subtitle: "12 м² · Спа-стиль",
    tag: "Чистовые работы",
  },
];

export function Portfolio() {
  return (
    <Section id="portfolio">
      <Container maxWidth="xl" css={{ alignItems: "stretch" }}>
        <SectionHeader>
          <SectionEyebrow>Наши работы</SectionEyebrow>
          <SectionTitle>Проекты</SectionTitle>
          <SectionLead>
            Более 480 реализованных интерьеров. Вот лишь несколько недавних —
            от полной реконструкции до точечной работы над одной комнатой.
          </SectionLead>
        </SectionHeader>

        <ProjectGrid>
          {projects.map((p, i) => (
            <ProjectCard key={i}>
              <ProjectImage src={p.image} alt={p.title} />
              <ProjectOverlay>
                <ProjectTag>{p.tag}</ProjectTag>
                <ProjectTitle>{p.title}</ProjectTitle>
                <ProjectSubtitle>{p.subtitle}</ProjectSubtitle>
              </ProjectOverlay>
            </ProjectCard>
          ))}
        </ProjectGrid>

        <CenterButton>
          <Button variant="secondary" isOutline as="a" href="#contact">
            Обсудить ваш проект
            <Icon size="100" label="" css={{ color: "$onBackground" }}>
              <ArrowRight />
            </Icon>
          </Button>
        </CenterButton>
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
  maxWidth: "640px",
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

const SectionLead = styled("p", {
  fontFamily: "$body",
  fontSize: "$125",
  lineHeight: "$body",
  color: "$onBackground-subtle",
  margin: 0,
});

const ProjectGrid = styled("div", {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "$200",
  width: "100%",
  "@notSm": {
    gridTemplateColumns: "repeat(3, 1fr)",
  },
});

const ProjectCard = styled("div", {
  position: "relative",
  borderRadius: "$075",
  overflow: "hidden",
  aspectRatio: "3 / 4",
  cursor: "pointer",
  boxShadow: "$200",
  transition: "box-shadow 0.3s ease, transform 0.3s ease",
  "&:hover": {
    boxShadow: "$400",
    transform: "translateY(-4px)",
  },
});

const ProjectImage = styled("img", {
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

const ProjectOverlay = styled("div", {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  padding: "$200",
  background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)",
  display: "flex",
  flexDirection: "column",
  gap: "$050",
});

const ProjectTag = styled("span", {
  fontFamily: "$meta",
  fontSize: "$075",
  color: "$spark100",
  textTransform: "uppercase",
  letterSpacing: "0.1em",
});

const ProjectTitle = styled("span", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$150",
  color: "$gray700",
  lineHeight: "$headline",
});

const ProjectSubtitle = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$gray400",
});

const CenterButton = styled("div", {
  display: "flex",
  justifyContent: "center",
  marginTop: "$400",
});
