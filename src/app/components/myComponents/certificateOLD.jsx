import React from "react";
import { Box, Typography, Stack, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import { formatearFechaUTC, formatearNombreyApellido } from "@/utils/helpers";

// Styled Components para el certificado limpio y elegante - Nueva paleta
const CertificateContainer = styled(Box)(({ theme }) => ({
  width: "1070px",
  height: "770px",
  background: `linear-gradient(135deg, 
    #122034 0%, 
    #1a2d47 25%, 
    #122034 50%, 
    #1a2d47 75%, 
    #122034 100%)`,
  position: "relative",
  overflow: "hidden",
  border: "8px solid #07ff72",
  borderRadius: "16px",
  boxShadow: `
    0 0 0 2px #05cc5c,
    0 20px 40px rgba(0, 0, 0, 0.5),
    0 0 30px rgba(7, 255, 114, 0.3)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: "20px",
    left: "20px",
    right: "20px",
    bottom: "20px",
    border: "2px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "8px",
    pointerEvents: "none",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 20% 20%, rgba(7, 255, 114, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(7, 255, 114, 0.06) 0%, transparent 50%)
    `,
    pointerEvents: "none",
  },
}));

const WatermarkLogo = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  right: "80px",
  transform: "translateY(-50%)",
  width: "200px",
  height: "200px",
  backgroundImage: "url('/images/logos/IsoBlanco.svg')",
  backgroundSize: "contain",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  opacity: 0.15,
  pointerEvents: "none",
  zIndex: 1,
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  height: "100%",
  padding: "50px 60px",
  display: "flex",
  flexDirection: "column",
}));

const HeaderSection = styled(Stack)(({ theme }) => ({
  alignItems: "flex-end",
  marginBottom: "40px",
}));

const BrandText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "22px",
  letterSpacing: "2px",
  textTransform: "uppercase",
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.4))",
}));

const MainSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
}));

const TitleSection = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: "45px",
}));

const CertificateTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "44px",
  letterSpacing: "2px",
  textTransform: "uppercase",
  marginBottom: "15px",
  lineHeight: 1.1,
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.5))",
}));

const NameText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "38px",
  letterSpacing: "1.5px",
  lineHeight: 1.2,
  textShadow: "2px 2px 8px rgba(0, 0, 0, 0.7), 0 0 15px rgba(7, 255, 114, 0.3)",
  marginBottom: "15px",
}));

const ContentSection = styled(Grid)(({ theme }) => ({
  marginBottom: "40px",
}));

const TextCard = styled(Box)(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.97)",
  border: "2px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "12px",
  padding: "25px",
  marginBottom: "20px",
  boxShadow: `
    0 4px 15px rgba(0, 0, 0, 0.2),
    0 0 20px rgba(7, 255, 114, 0.1)
  `,
}));

const DescriptionText = styled(Typography)(({ theme }) => ({
  color: "#122034",
  fontSize: "18px",
  lineHeight: 1.7,
  fontWeight: 500,
  textAlign: "justify",

  "& strong": {
    background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: 700,
  },
}));

const MotivationalText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "16px",
  lineHeight: 1.6,
  fontWeight: 400,
  textAlign: "justify",
  fontStyle: "italic",
  opacity: 0.9,
  textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
}));

const DateSection = styled(Box)(({ theme }) => ({
  marginBottom: "30px",
}));

const DateText = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontSize: "16px",
  fontWeight: 600,
  textAlign: "left",
  textShadow: "0 0 8px rgba(7, 255, 114, 0.5)",
}));

const FooterSection = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  marginTop: "auto",
}));

const SignatureBox = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: "20px 0",
  borderTop: "2px solid #07ff72",
  minWidth: "200px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
  boxShadow: "0 -2px 10px rgba(7, 255, 114, 0.2)",
}));

const SignatureImage = styled("img")(({ theme }) => ({
  width: "120px",
  height: "auto",
  maxHeight: "60px",
  objectFit: "contain",
  opacity: 0.9,
  filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))",
}));

const SignatureText = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontSize: "16px",
  fontWeight: 600,
  lineHeight: 1.3,
  textShadow: "0 0 8px rgba(7, 255, 114, 0.5)",
}));

const DecorativeElement = styled(Box)(({ theme }) => ({
  position: "absolute",
  width: "50px",
  height: "50px",
  background: `linear-gradient(45deg, #07ff72, #05cc5c)`,
  clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
  opacity: 0.2,
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.4))",
}));

export default function Certificate({
  firstName,
  lastName,
  fase,
  fecha,
  typeMarket,
  typeChallenge,
  account,
}) {
  function obtenerTextoCertificado() {
    if (typeChallenge === "1 Fase") {
      return (
        <>
          <strong>¡Felicidades!</strong> Has aprobado la única fase del desafío
          de Synthetics con cuenta <strong>{account}</strong>. Este logro
          refleja tu dedicación, constancia y esfuerzo en tu camino como trader.
          ¡Sigue así!
        </>
      );
    }

    if (typeChallenge === "2 Fases") {
      if (fase === 1) {
        return (
          <>
            ¡Felicidades! Has aprobado la primera fase del desafío de Synthetics
            de dos fases con cuenta <strong>{account}</strong>. Este logro
            demuestra tu compromiso y te acerca más a tu meta como trader.
            ¡Vamos por la siguiente!
          </>
        );
      } else if (fase === 2) {
        return (
          <>
            ¡Felicidades! Has aprobado la segunda y última fase del desafío de
            Synthetics con cuenta <strong>{account}</strong>. Has demostrado
            disciplina y constancia en todo el proceso. ¡Bien hecho!
          </>
        );
      }
    }

    return (
      <>
        <strong>¡Felicidades!</strong> Has logrado una nueva meta en tu desafío
        como trader.
      </>
    );
  }

  return (
    <CertificateContainer>
      {/* Logo como marca de agua */}
      <WatermarkLogo />

      {/* Elementos decorativos en las esquinas */}
      <DecorativeElement sx={{ top: "40px", left: "40px" }} />
      <DecorativeElement
        sx={{ top: "40px", right: "40px", transform: "rotate(90deg)" }}
      />
      <DecorativeElement
        sx={{ bottom: "40px", left: "40px", transform: "rotate(-90deg)" }}
      />
      <DecorativeElement
        sx={{ bottom: "40px", right: "40px", transform: "rotate(180deg)" }}
      />

      <ContentWrapper>
        {/* Header */}
        <HeaderSection>
          <BrandText>veltrixfunding.com</BrandText>
        </HeaderSection>

        <MainSection>
          {/* Título y nombre */}
          <TitleSection>
            <CertificateTitle>Certificado de Excelencia</CertificateTitle>
            <Typography
              sx={{
                color: "#ffffff",
                fontSize: "18px",
                fontWeight: 400,
                marginBottom: "25px",
                opacity: 0.85,
              }}
            >
              Otorgado a
            </Typography>
            <NameText>
              {`${formatearNombreyApellido(
                firstName
              )} ${formatearNombreyApellido(lastName)}`}
            </NameText>
          </TitleSection>

          {/* Contenido */}
          <ContentSection container spacing={0}>
            <Grid item xs={8}>
              <TextCard>
                <DescriptionText>{obtenerTextoCertificado()}</DescriptionText>
              </TextCard>

              <MotivationalText>
                Estamos emocionados de tenerte a bordo y convencidos de que
                juntos lograremos grandes cosas. ¡Estás a un paso de alcanzar
                tus metas y dar un salto hacia el éxito! ¡Sigue adelante!
              </MotivationalText>

              <DateSection>
                <DateText>
                  {`El presente certificado fue realizado el día ${formatearFechaUTC(
                    fecha
                  )}.`}
                </DateText>
              </DateSection>
            </Grid>
            <Grid item xs={4} />
          </ContentSection>

          {/* Footer */}
          <FooterSection>
            <Box />
            <SignatureBox>
              <SignatureImage
                src="/images/firma-directiva.png"
                alt="Firma Directiva"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <SignatureText>
                Directiva
                <br />
                Veltrix Funding
              </SignatureText>
            </SignatureBox>
          </FooterSection>
        </MainSection>
      </ContentWrapper>
    </CertificateContainer>
  );
}
