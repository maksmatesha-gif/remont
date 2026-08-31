import { styled, Container } from "@washingtonpost/wpds-ui-kit";

const stats = [
  { value: "12", label: "лет на рынке" },
  { value: "480+", label: "завершённых проектов" },
  { value: "38", label: "профессиональных мастеров" },
  { value: "3 года", label: "гарантии на все работы" },
];

export function Stats() {
  return (
    <Section>
      <Container maxWidth="xl" css={{ alignItems: "stretch" }}>
        <Grid>
          {stats.map((s, i) => (
            <Stat key={i}>
              <StatValue>{s.value}</StatValue>
              <StatLabel>{s.label}</StatLabel>
            </Stat>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}

const Section = styled("section", {
  paddingY: "$400",
  backgroundColor: "$primary",
  color: "$onPrimary",
});

const Grid = styled("div", {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "$200",
  width: "100%",
  "@notMd": {
    gridTemplateColumns: "repeat(4, 1fr)",
  },
});

const Stat = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$050",
  textAlign: "center",
});

const StatValue = styled("span", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$350",
  lineHeight: "$headline",
  color: "$onPrimary",
  "@notSm": {
    fontSize: "$400",
  },
});

const StatLabel = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onPrimary-subtle",
});
