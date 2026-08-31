import { styled, Container, Icon } from "@washingtonpost/wpds-ui-kit";
import Home from "@washingtonpost/wpds-assets/asset/home";
import Calendar from "@washingtonpost/wpds-assets/asset/calendar";
import Chart from "@washingtonpost/wpds-assets/asset/chart";
import Check from "@washingtonpost/wpds-assets/asset/check";

const services = [
  {
    icon: Home,
    title: "Ремонт под ключ",
    description: "Берём на себя всё: от демонтажа до клининга. Вы получаете готовую квартиру, в которую можно заехать.",
    points: ["Черновые и чистовые работы", "Электрика и сантехника", "Покраска и обои", "Укладка напольных покрытий"],
  },
  {
    icon: Calendar,
    title: "Дизайн-проект",
    description: "Создаём интерьер, который отражает ваш характер. 3D-визуализация, рабочие чертежи, спецификации материалов.",
    points: ["Планировочные решения", "3D-визуализация", "Чертежи для строителей", "Подбор мебели и света"],
  },
  {
    icon: Chart,
    title: "Авторский надзор",
    description: "Контролируем ход работ на каждом этапе. Отклонения от проекта — исправляем за свой счёт.",
    points: ["Еженедельные выезды", "Фото-отчёты в чате", "Контроль смет", "Приёмка скрытых работ"],
  },
];

export function Services() {
  return (
    <Section id="services">
      <Container maxWidth="xl" css={{ alignItems: "stretch" }}>
        <SectionHeader>
          <SectionEyebrow>Что мы делаем</SectionEyebrow>
          <SectionTitle>Услуги</SectionTitle>
          <SectionLead>
            Полный цикл работ — от идеи до ключа в двери. Вы общаетесь с одним
            куратором, а не с десятком подрядчиков.
          </SectionLead>
        </SectionHeader>

        <ServiceGrid>
          {services.map((s, i) => (
            <ServiceCard key={i}>
              <ServiceIcon>
                <Icon size="200" label="" css={{ color: "$onPrimary" }}>
                  <s.icon />
                </Icon>
              </ServiceIcon>
              <ServiceTitle>{s.title}</ServiceTitle>
              <ServiceDescription>{s.description}</ServiceDescription>
              <ServicePoints>
                {s.points.map((p, j) => (
                  <ServicePoint key={j}>
                    <Icon size="150" label="" css={{ color: "$success" }}>
                      <Check />
                    </Icon>
                    {p}
                  </ServicePoint>
                ))}
              </ServicePoints>
            </ServiceCard>
          ))}
        </ServiceGrid>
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

const ServiceGrid = styled("div", {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "$200",
  width: "100%",
  "@notSm": {
    gridTemplateColumns: "repeat(3, 1fr)",
  },
});

const ServiceCard = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$125",
  padding: "$300",
  backgroundColor: "$secondary",
  border: "1px solid $outline",
  borderRadius: "$075",
  transition: "box-shadow 0.3s ease, transform 0.3s ease",
  "&:hover": {
    boxShadow: "$300",
    transform: "translateY(-4px)",
  },
});

const ServiceIcon = styled("div", {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "$400",
  height: "$400",
  borderRadius: "$050",
  backgroundColor: "$primary",
  flexShrink: 0,
});

const ServiceTitle = styled("h3", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$200",
  lineHeight: "$headline",
  color: "$primary",
  margin: 0,
});

const ServiceDescription = styled("p", {
  fontFamily: "$body",
  fontSize: "$100",
  lineHeight: "$body",
  color: "$onBackground-subtle",
  margin: 0,
});

const ServicePoints = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$075",
  marginTop: "$050",
  paddingTop: "$150",
  borderTop: "1px solid $outline",
});

const ServicePoint = styled("div", {
  display: "flex",
  alignItems: "center",
  gap: "$075",
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onBackground",
});
