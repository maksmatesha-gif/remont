import { useState } from "react";
import { styled, Container, Button, Icon, InputText, InputTextarea } from "@washingtonpost/wpds-ui-kit";
import Phone from "@washingtonpost/wpds-assets/asset/phone";
import Email from "@washingtonpost/wpds-assets/asset/email";
import Geopin from "@washingtonpost/wpds-assets/asset/geopin";
import Check from "@washingtonpost/wpds-assets/asset/check";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Section id="contact">
      <Container maxWidth="xl" css={{ alignItems: "stretch" }}>
        <ContactGrid>
          <ContactInfo>
            <SectionEyebrow>Связаться</SectionEyebrow>
            <SectionTitle>Обсудим ваш ремонт?</SectionTitle>
            <SectionLead>
              Оставьте заявку — куратор перезвонит в течение 15 минут в
              рабочее время. Бесплатная консультация и выезд на замер.
            </SectionLead>

            <ContactDetails>
              <ContactItem>
                <ContactIcon>
                  <Icon size="200" label="" css={{ color: "$onPrimary" }}>
                    <Phone />
                  </Icon>
                </ContactIcon>
                <ContactLabel>Телефон</ContactLabel>
                <ContactValue href="tel:+74951234567">+7 (495) 123-45-67</ContactValue>
              </ContactItem>
              <ContactItem>
                <ContactIcon>
                  <Icon size="200" label="" css={{ color: "$onPrimary" }}>
                    <Email />
                  </Icon>
                </ContactIcon>
                <ContactLabel>Email</ContactLabel>
                <ContactValue href="mailto:hello@archideo.ru">hello@archideo.ru</ContactValue>
              </ContactItem>
              <ContactItem>
                <ContactIcon>
                  <Icon size="200" label="" css={{ color: "$onPrimary" }}>
                    <Geopin />
                  </Icon>
                </ContactIcon>
                <ContactLabel>Студия</ContactLabel>
                <ContactValue>Москва, Пресненская наб., 12</ContactValue>
              </ContactItem>
            </ContactDetails>
          </ContactInfo>

          <FormWrap>
            {submitted ? (
              <SuccessState>
                <SuccessIcon>
                  <Icon size="200" label="" css={{ color: "$onPrimary" }}>
                    <Check />
                  </Icon>
                </SuccessIcon>
                <SuccessTitle>Заявка отправлена!</SuccessTitle>
                <SuccessText>
                  Мы свяжемся с вами в течение 15 минут в рабочее время
                  (пн–пт, 10:00–19:00).
                </SuccessText>
                <Button variant="secondary" isOutline onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", message: "" }); }}>
                  Отправить ещё одну
                </Button>
              </SuccessState>
            ) : (
              <Form onSubmit={handleSubmit}>
                <FormField>
                  <InputText
                    id="contact-name"
                    name="name"
                    label="Ваше имя"
                    placeholder="Как к вам обращаться"
                    value={form.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </FormField>
                <FormField>
                  <InputText
                    id="contact-phone"
                    name="phone"
                    label="Телефон"
                    placeholder="+7 (___) ___-__-__"
                    value={form.phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </FormField>
                <FormField>
                  <InputTextarea
                    id="contact-message"
                    name="message"
                    label="Комментарий"
                    placeholder="Что нужно сделать, площадь, сроки..."
                    rows={4}
                    value={form.message}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setForm({ ...form, message: e.target.value })}
                  />
                </FormField>
                <Button variant="primary" type="submit" css={{ width: "100%" }}>
                  Отправить заявку
                </Button>
                <Privacy>
                  Нажимая кнопку, вы соглашаетесь с политикой обработки
                  персональных данных.
                </Privacy>
              </Form>
            )}
          </FormWrap>
        </ContactGrid>
      </Container>
    </Section>
  );
}

const Section = styled("section", {
  paddingY: "$600",
  backgroundColor: "$background",
});

const ContactGrid = styled("div", {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "$400",
  width: "100%",
  alignItems: "start",
  "@notSm": {
    gridTemplateColumns: "1fr 1fr",
    gap: "$500",
  },
});

const ContactInfo = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$150",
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
  maxWidth: "440px",
});

const ContactDetails = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "$200",
  marginTop: "$200",
});

const ContactItem = styled("div", {
  display: "flex",
  alignItems: "center",
  gap: "$150",
});

const ContactIcon = styled("div", {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "$350",
  height: "$350",
  borderRadius: "$050",
  backgroundColor: "$primary",
  flexShrink: 0,
});

const ContactLabel = styled("span", {
  fontFamily: "$meta",
  fontSize: "$087",
  color: "$onBackground-subtle",
  display: "block",
});

const ContactValue = styled("a", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$125",
  color: "$primary",
  textDecoration: "none",
  cursor: "pointer",
  "&:hover": {
    color: "$cta",
  },
});

const FormWrap = styled("div", {
  display: "flex",
  flexDirection: "column",
  padding: "$400",
  backgroundColor: "$secondary",
  borderRadius: "$100",
  border: "1px solid $outline",
  boxShadow: "$200",
});

const Form = styled("form", {
  display: "flex",
  flexDirection: "column",
  gap: "$200",
});

const FormField = styled("div", {
  display: "flex",
  flexDirection: "column",
});

const Privacy = styled("p", {
  fontFamily: "$meta",
  fontSize: "$075",
  color: "$onBackground-subtle",
  textAlign: "center",
  margin: 0,
});

const SuccessState = styled("div", {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "$150",
  textAlign: "center",
  padding: "$200",
});

const SuccessIcon = styled("div", {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "$500",
  height: "$500",
  borderRadius: "50%",
  backgroundColor: "$success",
});

const SuccessTitle = styled("h3", {
  fontFamily: "$headline",
  fontWeight: "$bold",
  fontSize: "$200",
  color: "$primary",
  margin: 0,
});

const SuccessText = styled("p", {
  fontFamily: "$body",
  fontSize: "$100",
  lineHeight: "$body",
  color: "$onBackground-subtle",
  margin: 0,
  maxWidth: "320px",
});
