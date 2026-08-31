import { styled, Container } from "@washingtonpost/wpds-ui-kit";

const steps = [
  {
    number: "01",
    title: "Знакомство и замер",
    description: "Выезжаем на объект, делаем замеры, обсуждаем пожелания и бюджет. Бесплатно.",
    duration: "1 день",
  },
  {
    number: "02",
    title: "Дизайн-проект и смета",
    description: "Создаём 3D-визуализацию, рабочие чертежи и фиксированную смету. Вы видите результат до начала работ.",
    duration: "2–3 недели",
  },
  {
    number: "03",
    title: "Черновые работы",
    description: "Демонтаж, возведение перегородок, электрика, сантехника, стяжка, выравнивание стен.",
    duration: "4–6 недель",
  },
  {
    number: "04",
    title: "Чистовые работы",
    description: "Покраска, обои, напольные покрытия, плитка, установка сантехники и розеток.",
    duration: "3–4 недели",
  },
  {
    number: "05",
    title: "Меблировка и декор",
    description: "Доставка и сборка мебели, шторы, освещение, декор. Финальный клининг.",
    duration: "1–2 недели",
  },
  {
    number: "06",
    title: "Сдача проекта",
    description: "Принимаем работы вместе с вами, подписываем акт, передаём ключи. Гарантия 3 года.",
    duration: "1 день",
  },
];

export function Process() {
  return (
    <Section id="process">
      <Container maxWidth="xl" css={{ alignItems: "stretch" }}>
        <SectionHeader>
          <SectionEyebrow>Как мы работаем</SectionEyebrow>
          <SectionTitle>Этапы ремонта</SectionTitle>
          <SectionLead>
            Прозрачный процесс без сюрпризов. Вы всегда знаете, на каком
            этапе находится ваш проект и что будет дальше.
          </SectionLead>
        </SectionHeader>

        <Timeline>
          {steps.map((s, i) => (
            <TimelineItem key={i}>
              <TimelineNumber>{s.number}</TimelineNumber>
              <TimelineContent>
                <TimelineTitleRow>
                  <TimelineTitle>{s.title}</TimelineTitle>
                  <TimelineDuration>{s.duration}</TimelineDuration>
                </TimelineTitleRow>
                <TimelineDescription>{s.description}</TimelineDescription>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </Section>
  );
}

const Section = styled("section", {
  paddingY: "$600",
  backgroundColor: "$background",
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

const Timeline = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: 0,
  width: "100%",
  maxWidth: "760px",
});

const TimelineItem = styled("div", {
  display: "flex",
  gap: "$200",
  paddingBottom: "$300",
  position: "relative",
  "&:not(:last-child)::before": {
    content: '""',
    position: "absolute",
    left: "$025",
    top: "$300",
    bottom: "$050",
    width: "2px",
    backgroundColor: "$outline",
  },
});

const TimelineNumber = styled("span", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$150",
  color: "$spark100",
  flexShrink: 0,
  width: "$200",
  lineHeight: "$200",
  zIndex: 1,
  backgroundColor: "$background",
});

const TimelineContent = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$050",
  flex: 1,
});

const TimelineTitleRow = styled("div", {
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: "$100",
  flexWrap: "wrap",
});

const TimelineTitle = styled("h3", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$175",
  lineHeight: "$headline",
  color: "$primary",
  margin: 0,
});

const TimelineDuration = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onBackground-subtle",
  backgroundColor: "$gray500",
  padding: "$025 $075",
  borderRadius: "$050",
});

const TimelineDescription = styled("p", {
  fontFamily: "$body",
  fontSize: "$100",
  lineHeight: "$body",
  color: "$onBackground-subtle",
  margin: 0,
});
