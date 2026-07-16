import React from "react";
import Box from "@mui/material/Box";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { styled } from "@mui/material/styles";
import { IconCircle } from "@tabler/icons-react";
import Image from "next/image";

// Paleta Veltrix Funding
const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

// Contenedor principal renovado
const BreadcrumbContainer = styled(Grid)(({ theme }) => ({
  background: `
    radial-gradient(circle at top left, rgba(7, 255, 114, 0.14), transparent 60%),
    radial-gradient(circle at bottom right, rgba(7, 255, 114, 0.10), transparent 65%),
    linear-gradient(135deg, rgba(18, 32, 52, 0.96), rgba(38, 38, 39, 0.98))
  `,
  backdropFilter: "blur(18px)",
  borderRadius: "18px",
  padding: theme.spacing(3, 3, 2.5, 3),
  marginBottom: theme.spacing(3),
  position: "relative",
  overflow: "hidden",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  boxShadow: `
    0 10px 32px rgba(0, 0, 0, 0.55),
    0 4px 16px rgba(7, 255, 114, 0.14)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg,
      ${COLORS.secondary} 0%,
      ${COLORS.light} 40%,
      ${COLORS.secondary} 100%)`,
    opacity: 0.9,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: `radial-gradient(ellipse at top right,
      rgba(7, 255, 114, 0.15) 0%,
      transparent 70%)`,
    pointerEvents: "none",
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2.5, 2, 2, 2),
    borderRadius: "14px",
  },
}));

const TitleText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${COLORS.light} 0%, ${COLORS.secondary} 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.9rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(1),
  letterSpacing: "0.02em",
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.6rem",
  },
}));

const SubtitleText = styled(Typography)(({ theme }) => ({
  color: COLORS.light,
  opacity: 0.85,
  fontWeight: 500,
  fontSize: "1rem",
  lineHeight: 1.4,
  marginBottom: theme.spacing(0.5),
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.95rem",
  },
}));

const DescriptionText = styled(Typography)(({ theme }) => ({
  color: COLORS.light,
  opacity: 0.7,
  fontWeight: 400,
  fontSize: "0.9rem",
  lineHeight: 1.5,
}));

const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
  marginTop: theme.spacing(1.5),
  "& .MuiTypography-root": {
    fontSize: "0.85rem",
    transition: "all 0.25s ease",
  },
  "& a": {
    color: COLORS.light,
    opacity: 0.65,
    textDecoration: "none",
    "&:hover": {
      color: COLORS.secondary,
      opacity: 1,
    },
  },
}));

const BreadcrumbSeparator = styled(IconCircle)(({ theme }) => ({
  color: "rgba(7, 255, 114, 0.7)",
  margin: "0 8px",
}));

const ImageContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  width: "100%",
  position: "relative",
  zIndex: 2,
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const FloatingImage = styled(Box)(({ theme }) => ({
  position: "relative",
  animation: "float 6s ease-in-out infinite",
  filter: "drop-shadow(0 10px 20px rgba(7, 255, 114, 0.24))",

  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "200px",
    height: "200px",
    background: `radial-gradient(circle,
      rgba(7, 255, 114, 0.18) 0%,
      transparent 70%)`,
    borderRadius: "50%",
    zIndex: -1,
  },

  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-8px)",
    },
  },
}));

const ContentContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
}));

const Breadcrumb = ({ subtitle, items, title, children, text }) => (
  <BreadcrumbContainer container>
    <Grid item xs={12} sm={7} lg={8}>
      <ContentContainer>
        <TitleText variant="h4">{title}</TitleText>

        {subtitle && <SubtitleText variant="h6">{subtitle}</SubtitleText>}

        {text && <DescriptionText variant="body1">{text}</DescriptionText>}

        {items && items.length > 0 && (
          <StyledBreadcrumbs
            separator={<BreadcrumbSeparator size="5" fill="currentColor" />}
            aria-label="breadcrumb"
          >
            {items.map((item, index) => (
              <div key={item.title || index}>
                {item.to ? (
                  <NextLink href={item.to} passHref>
                    <Typography component="a">{item.title}</Typography>
                  </NextLink>
                ) : (
                  <Typography
                    sx={{
                      color: COLORS.secondary,
                      opacity: 1,
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </Typography>
                )}
              </div>
            ))}
          </StyledBreadcrumbs>
        )}
      </ContentContainer>
    </Grid>
  </BreadcrumbContainer>
);

export default Breadcrumb;
